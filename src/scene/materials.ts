import * as THREE from 'three';

export interface SceneMaterialLibrary {
  ivoryStone: THREE.MeshStandardMaterial;
  pearlPlaster: THREE.MeshStandardMaterial;
  reflectiveFloor: THREE.MeshPhysicalMaterial;
  champagneMetal: THREE.MeshPhysicalMaterial;
  brushedSilver: THREE.MeshPhysicalMaterial;
  polishedChrome: THREE.MeshPhysicalMaterial;
  frostedPearlGlass: THREE.MeshPhysicalMaterial;
  smokedBlackGlass: THREE.MeshPhysicalMaterial;
  anodizedGunmetal: THREE.MeshPhysicalMaterial;
  obsidianFloor: THREE.MeshPhysicalMaterial;
  // Photorealistic Violet, Royal Purple, Midnight Navy, Indigo, Magenta & Cyan Palette
  deepVioletStone: THREE.MeshStandardMaterial;
  midnightNavyStone: THREE.MeshStandardMaterial;
  deepIndigoMetal: THREE.MeshPhysicalMaterial;
  royalPurpleGlass: THREE.MeshPhysicalMaterial;
  electricVioletAccent: THREE.MeshStandardMaterial;
  magentaHighlight: THREE.MeshStandardMaterial;
  cyanReflectionGlass: THREE.MeshPhysicalMaterial;
  waterMirrorPool: THREE.MeshPhysicalMaterial;
  // Studio Interior & Signage Materials
  zevarSignFace: THREE.MeshStandardMaterial;
  studioWalnutDesk: THREE.MeshStandardMaterial;
  studioCeilingStrip: THREE.MeshStandardMaterial;
  studioAcousticWall: THREE.MeshStandardMaterial;
  // Clean architectural UI & studio workstation displays (zero synthetic noise)
  servicesShowcaseScreen: THREE.MeshStandardMaterial;
  keralaAtelierScreen: THREE.MeshStandardMaterial;
  portfolioGateScreen: THREE.MeshStandardMaterial;
  workstationUiScreenA: THREE.MeshStandardMaterial;
  workstationUiScreenB: THREE.MeshStandardMaterial;
  textures: THREE.Texture[];
  dispose: () => void;
}

type DisplayKind = 'services' | 'kerala' | 'portfolio' | 'desk-web' | 'desk-commerce';

function createCleanDisplayTexture(kind: DisplayKind, maxAnisotropy: number): THREE.CanvasTexture {
  const w = 1024;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#090D20');
    bg.addColorStop(0.55, '#131036');
    bg.addColorStop(1, '#1D1042');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(225, 202, 158, 0.34)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(28, 28, w - 56, h - 56);

    if (kind === 'services') {
      ctx.fillStyle = '#E1CA9E';
      ctx.font = '500 13px monospace';
      ctx.fillText('ZEVAR DIGITAL CAPABILITIES', 64, 92);

      ctx.fillStyle = '#F7F4EC';
      ctx.font = '600 40px sans-serif';
      ctx.fillText('ENGINEERING MODERN', 64, 158);
      ctx.fillText('BRAND EXPERIENCES.', 64, 206);

      const cols: Array<{ title: string; color: string }> = [
        { title: '01  CUSTOM WEBSITE DEVELOPMENT', color: '#7D4BF2' },
        { title: '02  SHOPIFY STORE DEVELOPMENT', color: '#38B6D6' },
        { title: '03  WEBSITE REDESIGN', color: '#C23889' },
        { title: '04  DIGITAL MARKETING', color: '#DFC89E' },
      ];
      cols.forEach((col, i) => {
        const y = 266 + i * 68;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
        ctx.fillRect(64, y, w - 128, 52);
        ctx.fillStyle = col.color;
        ctx.fillRect(64, y, 5, 52);
        ctx.fillStyle = '#F4F1EA';
        ctx.font = '600 17px sans-serif';
        ctx.fillText(col.title, 92, y + 32);
      });
    } else if (kind === 'kerala') {
      ctx.fillStyle = '#56C6E2';
      ctx.font = '500 13px monospace';
      ctx.fillText('CALICUT · KERALA · INDIA', 64, 102);

      ctx.fillStyle = '#FAF8F4';
      ctx.font = '600 44px sans-serif';
      ctx.fillText('ZEVAR STUDIO', 64, 170);

      ctx.fillStyle = '#C23889';
      ctx.fillRect(64, 198, 96, 4);

      ctx.fillStyle = 'rgba(244, 241, 234, 0.88)';
      ctx.font = '400 21px sans-serif';
      ctx.fillText('India · UAE · UK · USA · Australia', 64, 268);

      ctx.fillStyle = '#6E3AE8';
      ctx.fillRect(64, 340, 260, 12);
      ctx.fillStyle = '#38B6D6';
      ctx.fillRect(344, 340, 220, 12);
      ctx.fillStyle = '#DFC89E';
      ctx.fillRect(584, 340, 180, 12);
    } else if (kind === 'portfolio') {
      ctx.fillStyle = '#C4B5FD';
      ctx.font = '500 13px monospace';
      ctx.fillText('SELECTED CLIENT ARCHIVE · 08 WORKS', 64, 102);

      ctx.fillStyle = '#FAF8F4';
      ctx.font = '600 42px sans-serif';
      ctx.fillText('PORTFOLIO SHOWCASE', 64, 168);

      const names = [
        'SKINITY+',
        'MAACCBRO',
        'EMERALD WASH',
        'EMMANUEL TRAVELS',
        'ALANKRIT WEAVES',
        'MARQA',
      ];
      names.forEach((n, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = 64 + col * 456;
        const y = 236 + row * 94;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
        ctx.fillRect(x, y, 424, 72);
        ctx.strokeStyle = 'rgba(136, 88, 242, 0.48)';
        ctx.strokeRect(x, y, 424, 72);
        ctx.fillStyle = '#F7F4EC';
        ctx.font = '600 18px sans-serif';
        ctx.fillText(n, x + 28, y + 43);
      });
    } else if (kind === 'desk-web') {
      // Crisp architectural layout wireframe on studio workstation monitor
      ctx.fillStyle = '#56C6E2';
      ctx.font = '500 13px monospace';
      ctx.fillText('ZEVAR INTERFACE SYSTEM · LAYOUT GRID', 58, 76);
      ctx.fillStyle = '#FAF8F4';
      ctx.fillRect(58, 108, 420, 220);
      ctx.fillStyle = '#1E1645';
      ctx.fillRect(74, 124, 388, 120);
      ctx.fillStyle = '#DFC89E';
      ctx.fillRect(74, 260, 180, 42);
      ctx.fillStyle = '#6E3AE8';
      ctx.fillRect(510, 108, 456, 460);
      ctx.fillStyle = '#FAF8F4';
      ctx.font = '600 28px sans-serif';
      ctx.fillText('BRAND ARCHITECTURE', 542, 168);
      ctx.fillStyle = 'rgba(250,248,244,0.2)';
      ctx.fillRect(542, 200, 380, 14);
      ctx.fillRect(542, 228, 320, 14);
      ctx.fillStyle = '#38B6D6';
      ctx.fillRect(58, 354, 420, 214);
    } else {
      // Crisp e-commerce storefront merchandising grid on workstation monitor
      ctx.fillStyle = '#DFC89E';
      ctx.font = '500 13px monospace';
      ctx.fillText('SHOPIFY COMMERCE ENGINE · STOREFRONT', 58, 76);
      for (let i = 0; i < 3; i += 1) {
        const cx = 58 + i * 314;
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.fillRect(cx, 114, 288, 320);
        ctx.fillStyle = i === 1 ? '#6E3AE8' : i === 2 ? '#C23889' : '#2E4388';
        ctx.fillRect(cx + 18, 134, 252, 190);
        ctx.fillStyle = '#FAF8F4';
        ctx.fillRect(cx + 18, 344, 180, 16);
        ctx.fillStyle = '#DFC89E';
        ctx.fillRect(cx + 18, 376, 95, 16);
      }
      ctx.fillStyle = 'rgba(223,200,158,0.18)';
      ctx.fillRect(58, 462, 908, 106);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createMaterialLibrary(
  renderer: THREE.WebGLRenderer,
  isSoftwareGl: boolean,
): SceneMaterialLibrary {
  const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  const servicesTex = createCleanDisplayTexture('services', maxAnisotropy);
  const keralaTex = createCleanDisplayTexture('kerala', maxAnisotropy);
  const portfolioTex = createCleanDisplayTexture('portfolio', maxAnisotropy);
  const deskWebTex = createCleanDisplayTexture('desk-web', maxAnisotropy);
  const deskCommerceTex = createCleanDisplayTexture('desk-commerce', maxAnisotropy);

  const ivoryStone = new THREE.MeshStandardMaterial({
    color: 0x131022,
    roughness: 0.56,
    metalness: 0.18,
    envMapIntensity: 0.95,
  });

  const pearlPlaster = new THREE.MeshStandardMaterial({
    color: 0x1a1530,
    roughness: 0.44,
    metalness: 0.22,
    envMapIntensity: 1.05,
  });

  const reflectiveFloor = new THREE.MeshPhysicalMaterial({
    color: 0x090814,
    roughness: 0.18,
    metalness: 0.24,
    clearcoat: 0.65,
    clearcoatRoughness: 0.14,
    envMapIntensity: 0.85,
  });

  const champagneMetal = new THREE.MeshPhysicalMaterial({
    color: 0xdfc89e,
    metalness: 0.95,
    roughness: 0.15,
    anisotropy: 0.7,
    clearcoat: 0.55,
    clearcoatRoughness: 0.09,
    envMapIntensity: 1.5,
  });

  const brushedSilver = new THREE.MeshPhysicalMaterial({
    color: 0xd6dae2,
    metalness: 0.92,
    roughness: 0.19,
    anisotropy: 0.7,
    clearcoat: 0.45,
    clearcoatRoughness: 0.11,
    envMapIntensity: 1.38,
  });

  const polishedChrome = new THREE.MeshPhysicalMaterial({
    color: 0xeef1f6,
    metalness: 1.0,
    roughness: 0.045,
    clearcoat: 0.7,
    clearcoatRoughness: 0.04,
    envMapIntensity: 1.7,
  });

  const frostedPearlGlass = new THREE.MeshPhysicalMaterial({
    color: 0xf7f4fb,
    metalness: 0.03,
    roughness: 0.1,
    transmission: isSoftwareGl ? 0 : 0.88,
    transparent: true,
    opacity: isSoftwareGl ? 0.54 : 1.0,
    ior: 1.52,
    thickness: 1.15,
    attenuationColor: new THREE.Color(0xc9b4ef),
    attenuationDistance: 2.6,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.4,
  });

  const smokedBlackGlass = new THREE.MeshPhysicalMaterial({
    color: 0x090b13,
    metalness: 0.16,
    roughness: 0.04,
    transparent: true,
    opacity: isSoftwareGl ? 0.82 : 0.86,
    ior: 1.54,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    envMapIntensity: 1.8,
  });

  const anodizedGunmetal = new THREE.MeshPhysicalMaterial({
    color: 0x171a27,
    metalness: 0.86,
    roughness: 0.22,
    anisotropy: 0.55,
    clearcoat: 0.35,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.32,
  });

  const obsidianFloor = new THREE.MeshPhysicalMaterial({
    color: 0x090d1f,
    roughness: 0.24,
    metalness: 0.2,
    clearcoat: 0.6,
    clearcoatRoughness: 0.16,
    envMapIntensity: 0.52,
  });

  const deepVioletStone = new THREE.MeshStandardMaterial({
    color: 0x1d113d,
    roughness: 0.42,
    metalness: 0.18,
    envMapIntensity: 0.98,
  });

  const midnightNavyStone = new THREE.MeshStandardMaterial({
    color: 0x0b132b,
    roughness: 0.42,
    metalness: 0.18,
    envMapIntensity: 0.92,
  });

  const deepIndigoMetal = new THREE.MeshPhysicalMaterial({
    color: 0x222966,
    metalness: 0.88,
    roughness: 0.16,
    clearcoat: 0.52,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.52,
  });

  const royalPurpleGlass = new THREE.MeshPhysicalMaterial({
    color: 0x45228c,
    metalness: 0.14,
    roughness: 0.045,
    transparent: true,
    opacity: isSoftwareGl ? 0.78 : 0.84,
    ior: 1.54,
    clearcoat: 1.0,
    clearcoatRoughness: 0.035,
    envMapIntensity: 1.8,
  });

  const electricVioletAccent = new THREE.MeshStandardMaterial({
    color: 0x7a44f2,
    emissive: new THREE.Color(0x5b2bd0),
    emissiveIntensity: 0.38,
    roughness: 0.18,
    metalness: 0.45,
  });

  const magentaHighlight = new THREE.MeshStandardMaterial({
    color: 0xbd3484,
    emissive: new THREE.Color(0x942264),
    emissiveIntensity: 0.32,
    roughness: 0.2,
    metalness: 0.4,
  });

  const cyanReflectionGlass = new THREE.MeshPhysicalMaterial({
    color: 0x1e84a4,
    metalness: 0.14,
    roughness: 0.045,
    transparent: true,
    opacity: isSoftwareGl ? 0.72 : 0.78,
    ior: 1.52,
    clearcoat: 1.0,
    clearcoatRoughness: 0.035,
    envMapIntensity: 1.75,
  });

  const waterMirrorPool = new THREE.MeshPhysicalMaterial({
    color: 0x081327,
    roughness: 0.09,
    metalness: 0.24,
    clearcoat: 0.8,
    clearcoatRoughness: 0.09,
    envMapIntensity: 0.72,
  });

  const zevarSignFace = new THREE.MeshStandardMaterial({
    color: 0xfbf7ee,
    emissive: new THREE.Color(0xdfd0ae),
    emissiveIntensity: 0.24,
    roughness: 0.16,
    metalness: 0.62,
    envMapIntensity: 1.25,
  });

  const studioWalnutDesk = new THREE.MeshStandardMaterial({
    color: 0x1e1923,
    roughness: 0.34,
    metalness: 0.12,
    envMapIntensity: 0.9,
  });

  const studioCeilingStrip = new THREE.MeshStandardMaterial({
    color: 0xf4e3c2,
    emissive: new THREE.Color(0xe5cb9a),
    emissiveIntensity: 0.48,
    roughness: 0.2,
    metalness: 0.1,
  });

  const studioAcousticWall = new THREE.MeshStandardMaterial({
    color: 0x121329,
    roughness: 0.65,
    metalness: 0.1,
    envMapIntensity: 0.7,
  });

  const makeScreenMat = (tex: THREE.CanvasTexture) =>
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: tex,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: tex,
      emissiveIntensity: 0.36,
      roughness: 0.14,
      metalness: 0.08,
      envMapIntensity: 0.85,
    });

  const servicesShowcaseScreen = makeScreenMat(servicesTex);
  const keralaAtelierScreen = makeScreenMat(keralaTex);
  const portfolioGateScreen = makeScreenMat(portfolioTex);
  const workstationUiScreenA = makeScreenMat(deskWebTex);
  const workstationUiScreenB = makeScreenMat(deskCommerceTex);

  const textures = [servicesTex, keralaTex, portfolioTex, deskWebTex, deskCommerceTex];

  const allMaterials = [
    ivoryStone,
    pearlPlaster,
    reflectiveFloor,
    champagneMetal,
    brushedSilver,
    polishedChrome,
    frostedPearlGlass,
    smokedBlackGlass,
    anodizedGunmetal,
    obsidianFloor,
    deepVioletStone,
    midnightNavyStone,
    deepIndigoMetal,
    royalPurpleGlass,
    electricVioletAccent,
    magentaHighlight,
    cyanReflectionGlass,
    waterMirrorPool,
    zevarSignFace,
    studioWalnutDesk,
    studioCeilingStrip,
    studioAcousticWall,
    servicesShowcaseScreen,
    keralaAtelierScreen,
    portfolioGateScreen,
    workstationUiScreenA,
    workstationUiScreenB,
  ];

  return {
    ivoryStone,
    pearlPlaster,
    reflectiveFloor,
    champagneMetal,
    brushedSilver,
    polishedChrome,
    frostedPearlGlass,
    smokedBlackGlass,
    anodizedGunmetal,
    obsidianFloor,
    deepVioletStone,
    midnightNavyStone,
    deepIndigoMetal,
    royalPurpleGlass,
    electricVioletAccent,
    magentaHighlight,
    cyanReflectionGlass,
    waterMirrorPool,
    zevarSignFace,
    studioWalnutDesk,
    studioCeilingStrip,
    studioAcousticWall,
    servicesShowcaseScreen,
    keralaAtelierScreen,
    portfolioGateScreen,
    workstationUiScreenA,
    workstationUiScreenB,
    textures,
    dispose: () => {
      allMaterials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}
