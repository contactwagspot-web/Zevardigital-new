import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createMaterialLibrary } from './materials';
import { buildZevarWorld } from './worldBuilder';
import { evaluateTimeline, SceneTimelineState } from './timelineLogic';

gsap.registerPlugin(ScrollTrigger);

export interface ZevarControllerOptions {
  container: HTMLElement;
  scrollTriggerEl: HTMLElement;
  onStateUpdate: (state: SceneTimelineState) => void;
  onWebGLUnsupported: () => void;
}

function detectSoftwareWebGL(): { supported: boolean; isSoftwareGl: boolean } {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl =
      (probeCanvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (probeCanvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) {
      return { supported: false, isSoftwareGl: true };
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

/**
 * Architectural studio IBL dome producing refined deep violet, indigo, subtle cyan,
 * champagne metallic, and warm pearl reflections on smoked glass and brushed metals.
 */
function createCinematicStudioEnv(): { scene: THREE.Scene; dispose: () => void } {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0b0f22);

  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];

  const addPanel = (
    color: number,
    intensity: number,
    w: number,
    h: number,
    pos: [number, number, number],
    look: [number, number, number],
  ) => {
    const g = new THREE.PlaneGeometry(w, h);
    const m = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    geos.push(g);
    mats.push(m);
    const mesh = new THREE.Mesh(g, m);
    mesh.position.set(...pos);
    mesh.lookAt(...look);
    envScene.add(mesh);
  };

  // Overhead pearl-ivory sky canopy
  addPanel(0xf4efe6, 0.92, 32, 32, [0, 22, 0], [0, 0, 0]);
  // Champagne metallic linear softbox
  addPanel(0xe5cb9a, 1.5, 7, 18, [16, 7, -4], [0, 2, 0]);
  // Royal purple & electric violet architectural strip
  addPanel(0x6339cf, 1.3, 10, 16, [-16, 7, 2], [0, 2, 0]);
  // Subtle cyan reflection strip
  addPanel(0x2fa6c7, 0.95, 6, 10, [-14, 9, -15], [0, 2, 0]);
  // Subtle magenta highlight strip
  addPanel(0xb0327d, 0.9, 6, 8, [14, 9, -15], [0, 2, 0]);
  // Deep indigo ground bounce
  addPanel(0x161b48, 0.65, 24, 10, [0, -12, 0], [0, 0, 0]);

  return {
    scene: envScene,
    dispose: () => {
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
    },
  };
}

export class ZevarSceneController {
  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private isSoftwareGl = false;
  private frameId = 0;
  private disposed = false;
  private paused = false;

  private targetProgress = 0;
  private smoothedProgress = 0;
  private pointerX = 0;
  private pointerY = 0;
  private smoothedPointerX = 0;
  private smoothedPointerY = 0;

  private lastReportedProgress = -1;
  private lastReportedStage = -1;

  private startTimeMs = performance.now();
  private lastTickMs = performance.now();
  private scrollTriggerInstance: ScrollTrigger | null = null;
  private resumeTickCallback: (() => void) | null = null;

  // Reusable scratch math objects (zero GC in render loop)
  private readonly _lookAt = new THREE.Vector3();
  private readonly _camPos = new THREE.Vector3();
  private readonly _fogIvory = new THREE.Color(0x0b0818);
  private readonly _fogIndigo = new THREE.Color(0x0d0b22);
  private readonly _fogDuskViolet = new THREE.Color(0x160e33);
  private readonly _fogDeepViolet = new THREE.Color(0x120a2c);
  private readonly _fogMidnight = new THREE.Color(0x07060f);
  private readonly _fogColor = new THREE.Color(0x0b0818);
  private readonly _fogDarkTarget = new THREE.Color(0x120a2c);

  private readonly _keyWarm = new THREE.Color(0xe6dcff);
  private readonly _keyVioletTint = new THREE.Color(0xd5c4ff);
  private readonly _rimChampagne = new THREE.Color(0xa855f7);
  private readonly _rimElectricViolet = new THREE.Color(0x8b5cf6);
  private readonly _rimCyan = new THREE.Color(0xc4b5fd);

  private readonly _hemiDaySky = new THREE.Color(0x3b2678);
  private readonly _hemiVioletSky = new THREE.Color(0x5b3bc4);
  private readonly _hemiIndigoSky = new THREE.Color(0x3a2c7a);
  private readonly _hemiDayGround = new THREE.Color(0x0b0816);
  private readonly _hemiDarkGround = new THREE.Color(0x080612);

  private cleanupCallbacks: Array<() => void> = [];

  constructor(private readonly options: ZevarControllerOptions) {
    this.init();
  }

  private init(): void {
    const { container, scrollTriggerEl, onWebGLUnsupported } = this.options;
    const { supported, isSoftwareGl } = detectSoftwareWebGL();
    if (!supported) {
      onWebGLUnsupported();
      return;
    }
    this.isSoftwareGl = isSoftwareGl;

    const width = Math.max(1, container.clientWidth || window.innerWidth);
    const height = Math.max(1, container.clientHeight || window.innerHeight);
    const isMobile = width < 768;

    this.renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: isSoftwareGl,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2),
    );
    this.renderer.setSize(width, height);
    this.renderer.shadowMap.enabled = !isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = this.renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.setAttribute('data-testid', 'zevar-webgl-canvas');
    container.appendChild(canvas);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      this.cancelPendingFrame();
    };
    const onContextRestored = () => {
      if (!this.disposed && !this.paused) {
        this.scheduleNextTick();
      }
    };
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0b0818);
    const fog = new THREE.FogExp2(0x0b0818, 0.011);
    this.scene.fog = fog;

    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 300);

    // Architectural studio IBL
    const pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    const studioEnv = createCinematicStudioEnv();
    const envTarget = pmremGenerator.fromScene(studioEnv.scene, 0.045);
    this.scene.environment = envTarget.texture;
    studioEnv.dispose();
    pmremGenerator.dispose();

    // 3-Point architectural rig + purple hero & studio interior lights
    const hemiLight = new THREE.HemisphereLight(0x4b3391, 0x0b0816, 1.05);
    hemiLight.position.set(0, 30, 0);
    this.scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xe6dcff, 2.25);
    keyLight.position.set(16, 28, 18);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 90;
    const d = 26;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    this.scene.add(keyLight);
    this.scene.add(keyLight.target);

    const rimLight = new THREE.DirectionalLight(0xa855f7, 1.35);
    rimLight.position.set(-14, 14, -72);
    this.scene.add(rimLight);

    // Focused violet accent illuminating the opening Hero Floating Sculpture
    const heroOrbLight = new THREE.PointLight(0x8b5cf6, 2.6, 24, 1.4);
    heroOrbLight.position.set(3.2, 5.2, 16);
    this.scene.add(heroOrbLight);

    // Subtle architectural interior glow inside the ZEVAR glass studio (no shadow map overhead)
    const studioBayLight = new THREE.PointLight(0xf2dec0, 2.2, 48, 1.35);
    studioBayLight.position.set(0, 6.8, -104);
    this.scene.add(studioBayLight);

    const atelierLoungeLight = new THREE.PointLight(0x8d6af5, 2.0, 44, 1.35);
    atelierLoungeLight.position.set(0, 6.8, -142);
    this.scene.add(atelierLoungeLight);

    const materials = createMaterialLibrary(this.renderer, isSoftwareGl);
    const world = buildZevarWorld(materials);
    this.scene.add(world.root);

    // Initial state evaluation & shader warm-up on GPU
    const initialState = evaluateTimeline(0);
    this.applySceneState(initialState, 0, world, fog, keyLight, hemiLight, rimLight);
    this.options.onStateUpdate(initialState);

    if (!isSoftwareGl) {
      this.renderer.compile(this.scene, this.camera);
    }

    // GSAP ScrollTrigger bound to the 480vh cinematic #home section
    this.scrollTriggerInstance = ScrollTrigger.create({
      trigger: scrollTriggerEl,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        this.targetProgress = self.progress;
      },
      onLeave: () => {
        this.targetProgress = 1;
        this.smoothedProgress = 1;
        const endState = evaluateTimeline(1);
        this.applySceneState(endState, 0, world, fog, keyLight, hemiLight, rimLight);
        this.renderer.render(this.scene, this.camera);
        this.options.onStateUpdate(endState);
        this.setPaused(true);
      },
      onEnterBack: () => {
        this.setPaused(false);
      },
    });

    const handleViewportResize = () => {
      if (this.disposed) return;
      const w = Math.max(1, container.clientWidth || window.innerWidth);
      const h = Math.max(1, container.clientHeight || window.innerHeight);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setPixelRatio(
        this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, w < 768 ? 1.5 : 2),
      );
      this.renderer.setSize(w, h);
      this.renderer.render(this.scene, this.camera);
      ScrollTrigger.refresh();
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => handleViewportResize())
        : null;
    resizeObserver?.observe(container);

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      this.pointerX = THREE.MathUtils.clamp(nx, -1, 1);
      this.pointerY = THREE.MathUtils.clamp(ny, -1, 1);
    };

    window.addEventListener('resize', handleViewportResize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const tick = () => {
      if (this.disposed || this.paused) return;
      const now = performance.now();
      const delta = Math.min((now - this.lastTickMs) / 1000, 0.1);
      const elapsed = (now - this.startTimeMs) / 1000;
      this.lastTickMs = now;

      this.smoothedProgress = THREE.MathUtils.damp(
        this.smoothedProgress,
        this.targetProgress,
        8.5,
        delta,
      );
      if (Math.abs(this.smoothedProgress - this.targetProgress) < 0.0002) {
        this.smoothedProgress = this.targetProgress;
      }

      this.smoothedPointerX = THREE.MathUtils.damp(this.smoothedPointerX, this.pointerX, 4.0, delta);
      this.smoothedPointerY = THREE.MathUtils.damp(this.smoothedPointerY, this.pointerY, 4.0, delta);

      const state = evaluateTimeline(this.smoothedProgress);
      this.applySceneState(state, elapsed, world, fog, keyLight, hemiLight, rimLight);

      if (
        Math.abs(state.progress - this.lastReportedProgress) >= 0.003 ||
        state.activeStageIndex !== this.lastReportedStage
      ) {
        this.lastReportedProgress = state.progress;
        this.lastReportedStage = state.activeStageIndex;
        this.options.onStateUpdate(state);
      }

      this.renderer.render(this.scene, this.camera);

      if (this.isSoftwareGl) {
        this.afterDraw(tick);
      } else {
        this.frameId = requestAnimationFrame(tick);
      }
    };

    this.resumeTickCallback = tick;

    this.renderer.render(this.scene, this.camera);
    if (this.isSoftwareGl) {
      this.afterDraw(tick);
    } else {
      this.frameId = requestAnimationFrame(tick);
    }

    this.cleanupCallbacks.push(() => {
      resizeObserver?.disconnect();
      window.removeEventListener('resize', handleViewportResize);
      window.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      this.scrollTriggerInstance?.kill();
      world.dispose();
      materials.dispose();
      envTarget.dispose();
      this.renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    });
  }

  public setPaused(nextPaused: boolean): void {
    if (this.disposed || this.paused === nextPaused) return;
    this.paused = nextPaused;
    this.renderer.domElement.setAttribute('data-paused', nextPaused ? 'true' : 'false');
    if (nextPaused) {
      this.cancelPendingFrame();
    } else {
      this.lastTickMs = performance.now();
      this.scheduleNextTick();
    }
  }

  private applySceneState(
    state: SceneTimelineState,
    elapsed: number,
    world: ReturnType<typeof buildZevarWorld>,
    fog: THREE.FogExp2,
    keyLight: THREE.DirectionalLight,
    hemiLight: THREE.HemisphereLight,
    rimLight: THREE.DirectionalLight,
  ): void {
    const parallaxScale = (1 - state.zevarReveal * 0.55) * 0.28;
    this._camPos.set(
      state.cameraPosition.x + this.smoothedPointerX * parallaxScale,
      state.cameraPosition.y - this.smoothedPointerY * parallaxScale * 0.35,
      state.cameraPosition.z,
    );
    this.camera.position.copy(this._camPos);

    this._lookAt.set(
      state.cameraTarget.x + this.smoothedPointerX * parallaxScale * 0.22,
      state.cameraTarget.y - this.smoothedPointerY * parallaxScale * 0.16,
      state.cameraTarget.z,
    );
    this.camera.lookAt(this._lookAt);

    if (Math.abs(this.camera.fov - state.cameraFov) > 0.05) {
      this.camera.fov = state.cameraFov;
      this.camera.updateProjectionMatrix();
    }

    // Photorealistic grading: Warm Ivory -> Royal Violet Dusk -> Deep Violet -> Midnight Indigo Studio -> Portfolio Horizon
    this._fogColor.copy(this._fogIvory);
    if (state.darkAtmosphereFactor > 0.001) {
      this._fogDarkTarget
        .copy(this._fogDeepViolet)
        .lerp(this._fogMidnight, THREE.MathUtils.smoothstep(state.progress, 0.54, 0.88));
      const d = state.darkAtmosphereFactor;
      if (d < 0.5) {
        this._fogColor.lerp(this._fogDuskViolet, d * 2);
      } else {
        this._fogColor.copy(this._fogDuskViolet).lerp(this._fogDarkTarget, (d - 0.5) * 2);
      }
    } else if (state.violetAtmosphereFactor > 0.001) {
      this._fogColor.lerp(this._fogIndigo, state.violetAtmosphereFactor * 0.14);
    }

    (this.scene.background as THREE.Color).copy(this._fogColor);
    fog.color.copy(this._fogColor);
    fog.density = state.fogDensity;

    keyLight.color.lerpColors(
      this._keyWarm,
      this._keyVioletTint,
      state.darkAtmosphereFactor * 0.45,
    );
    keyLight.intensity = 2.15 * state.lightIntensityScale;
    keyLight.position.set(14, 28, state.cameraPosition.z + 12);
    keyLight.target.position.set(0, 2, state.cameraTarget.z);
    keyLight.target.updateMatrixWorld();

    const hemiTargetSky =
      state.progress > 0.68 ? this._hemiIndigoSky : this._hemiVioletSky;
    hemiLight.color.lerpColors(
      this._hemiDaySky,
      hemiTargetSky,
      state.darkAtmosphereFactor,
    );
    hemiLight.groundColor.lerpColors(
      this._hemiDayGround,
      this._hemiDarkGround,
      state.darkAtmosphereFactor,
    );
    hemiLight.intensity =
      (1.12 + state.digitalTransition * 0.1) * (1 - state.darkAtmosphereFactor * 0.3);

    rimLight.color.copy(this._rimChampagne);
    if (state.violetAtmosphereFactor > 0.15) {
      rimLight.color.lerp(this._rimElectricViolet, state.violetAtmosphereFactor * 0.55);
    }
    if (state.keralaReveal > 0.1) {
      rimLight.color.lerp(this._rimCyan, state.keralaReveal * 0.55);
    }
    rimLight.position.set(-14, 15, state.cameraTarget.z - 20);
    rimLight.intensity = 1.02 + state.darkAtmosphereFactor * 0.52;

    const isNarrowViewport = this.camera.aspect < 0.9;
    world.update(state, elapsed, this.smoothedPointerX, this.smoothedPointerY, isNarrowViewport);
  }

  private afterDraw(cb: () => void): void {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    if (typeof gl.fenceSync === 'function') {
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (this.disposed || this.paused) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (status === gl.UNSIGNALED) {
          this.frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          this.frameId = window.setTimeout(cb, 80);
        }
      };
      this.frameId = window.setTimeout(poll, 5);
    } else {
      this.frameId = window.setTimeout(cb, 80);
    }
  }

  private cancelPendingFrame(): void {
    cancelAnimationFrame(this.frameId);
    clearTimeout(this.frameId);
  }

  private scheduleNextTick(): void {
    if (!this.resumeTickCallback || this.disposed || this.paused) return;
    if (this.isSoftwareGl) {
      this.frameId = window.setTimeout(this.resumeTickCallback, 16);
    } else {
      this.frameId = requestAnimationFrame(this.resumeTickCallback);
    }
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.cancelPendingFrame();
    this.cleanupCallbacks.forEach((fn) => fn());
    this.cleanupCallbacks = [];
  }
}
