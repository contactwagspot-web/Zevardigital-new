import * as THREE from 'three';
import { SceneMaterialLibrary } from './materials';
import { SceneTimelineState } from './timelineLogic';

export interface WorldHandles {
  root: THREE.Group;
  update: (
    state: SceneTimelineState,
    elapsedSeconds: number,
    pointerX?: number,
    pointerY?: number,
    isNarrowViewport?: boolean,
  ) => void;
  dispose: () => void;
}

interface CeilingRibPair {
  left: THREE.Group;
  right: THREE.Group;
  baseY: number;
  index: number;
}

interface CrescentBlade {
  pivot: THREE.Group;
  baseAngle: number;
}

function createExtrudedLetterZ(depth: number): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  s.moveTo(-0.55, 0.8);
  s.lineTo(0.55, 0.8);
  s.lineTo(0.55, 0.56);
  s.lineTo(-0.22, -0.56);
  s.lineTo(0.55, -0.56);
  s.lineTo(0.55, -0.8);
  s.lineTo(-0.55, -0.8);
  s.lineTo(-0.55, -0.56);
  s.lineTo(0.22, 0.56);
  s.lineTo(-0.55, 0.56);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.025,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

function createExtrudedLetterE(depth: number): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  s.moveTo(-0.5, -0.8);
  s.lineTo(0.5, -0.8);
  s.lineTo(0.5, -0.56);
  s.lineTo(-0.22, -0.56);
  s.lineTo(-0.22, -0.12);
  s.lineTo(0.36, -0.12);
  s.lineTo(0.36, 0.12);
  s.lineTo(-0.22, 0.12);
  s.lineTo(-0.22, 0.56);
  s.lineTo(0.5, 0.56);
  s.lineTo(0.5, 0.8);
  s.lineTo(-0.5, 0.8);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.025,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

function createExtrudedLetterV(depth: number): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  s.moveTo(-0.58, 0.8);
  s.lineTo(-0.3, 0.8);
  s.lineTo(0.0, -0.4);
  s.lineTo(0.3, 0.8);
  s.lineTo(0.58, 0.8);
  s.lineTo(0.14, -0.8);
  s.lineTo(-0.14, -0.8);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.025,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

function createExtrudedLetterA(depth: number): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  s.moveTo(-0.58, -0.8);
  s.lineTo(-0.14, 0.8);
  s.lineTo(0.14, 0.8);
  s.lineTo(0.58, -0.8);
  s.lineTo(0.3, -0.8);
  s.lineTo(0.18, -0.34);
  s.lineTo(-0.18, -0.34);
  s.lineTo(-0.3, -0.8);
  s.closePath();

  const hole = new THREE.Path();
  hole.moveTo(-0.12, -0.1);
  hole.lineTo(0.12, -0.1);
  hole.lineTo(0.0, 0.44);
  hole.closePath();
  s.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(s, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.025,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

function createExtrudedLetterR(depth: number): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  s.moveTo(-0.52, -0.8);
  s.lineTo(-0.24, -0.8);
  s.lineTo(-0.24, -0.12);
  s.lineTo(0.02, -0.12);
  s.lineTo(0.28, -0.8);
  s.lineTo(0.58, -0.8);
  s.lineTo(0.28, -0.06);
  s.quadraticCurveTo(0.54, 0.06, 0.54, 0.38);
  s.quadraticCurveTo(0.54, 0.8, 0.06, 0.8);
  s.lineTo(-0.52, 0.8);
  s.closePath();

  const hole = new THREE.Path();
  hole.moveTo(-0.24, 0.12);
  hole.lineTo(0.05, 0.12);
  hole.quadraticCurveTo(0.26, 0.12, 0.26, 0.35);
  hole.quadraticCurveTo(0.26, 0.56, 0.05, 0.56);
  hole.lineTo(-0.24, 0.56);
  hole.closePath();
  s.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(s, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.025,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

/**
 * Builds the unified 6-stage ZEVAR architectural world (z = +28 down to -220):
 * 1. Ivory Architectural Colonnade & Pivot Gates
 * 2. Kinetic Champagne & Royal-Purple Glass Sculpture
 * 3. Exterior Smoked-Glass ZEVAR Studio Facade & Automatic Entrance Doors
 * 4. Creative Agency Studio Interior (Executive Workstations, Cove Ceiling, Services Wall)
 * 5. Calicut Executive Lounge & Reflecting Pool
 * 6. Portfolio Horizon Portal
 */
export function buildZevarWorld(materials: SceneMaterialLibrary): WorldHandles {
  const root = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const track = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };

  // =========================================================================
  // 0. CONTINUOUS SEAMLESS FLOOR PLANES (Day Stone z:+32..-46 -> Midnight Obsidian z:-46..-236)
  // =========================================================================
  const floorDayGeo = track(new THREE.PlaneGeometry(110, 78));
  const floorDay = new THREE.Mesh(floorDayGeo, materials.reflectiveFloor);
  floorDay.rotation.x = -Math.PI / 2;
  floorDay.position.set(0, 0, -7);
  floorDay.receiveShadow = true;
  root.add(floorDay);

  const floorNightGeo = track(new THREE.PlaneGeometry(140, 192));
  const floorNight = new THREE.Mesh(floorNightGeo, materials.obsidianFloor);
  floorNight.rotation.x = -Math.PI / 2;
  floorNight.position.set(0, -0.004, -142);
  floorNight.receiveShadow = true;
  root.add(floorNight);

  // Subtle champagne floor threshold marking the shift into the violet plaza
  const thresholdInlay = new THREE.Mesh(
    track(new THREE.BoxGeometry(24, 0.03, 0.22)),
    materials.champagneMetal,
  );
  thresholdInlay.position.set(0, 0.015, -46);
  root.add(thresholdInlay);

  // Perspective guide rails along central axis (deep violet architectural inlay)
  const railGeoDay = track(new THREE.BoxGeometry(0.08, 0.025, 74));
  const leftRailDay = new THREE.Mesh(railGeoDay, materials.deepIndigoMetal);
  leftRailDay.position.set(-4.8, 0.025, -9);
  const rightRailDay = new THREE.Mesh(railGeoDay, materials.deepIndigoMetal);
  rightRailDay.position.set(4.8, 0.025, -9);
  root.add(leftRailDay, rightRailDay);

  const railGeoNight = track(new THREE.BoxGeometry(0.075, 0.026, 136));
  const leftRailNight = new THREE.Mesh(railGeoNight, materials.deepIndigoMetal);
  leftRailNight.position.set(-4.6, 0.024, -120);
  const rightRailNight = new THREE.Mesh(railGeoNight, materials.deepIndigoMetal);
  rightRailNight.position.set(4.6, 0.024, -120);
  root.add(leftRailNight, rightRailNight);

  // =========================================================================
  // STAGE 01: ARCHITECTURAL CORRIDOR & PIVOT GATES (z: +24 to -12)
  // =========================================================================
  const archGroup = new THREE.Group();
  root.add(archGroup);

  const plinthGeo = track(new THREE.BoxGeometry(2.3, 0.75, 2.3));
  const collarGeo = track(new THREE.BoxGeometry(2.05, 0.14, 2.05));
  const shaftGeo = track(new THREE.BoxGeometry(1.65, 9.8, 1.65));
  const capitalGeo = track(new THREE.BoxGeometry(2.2, 0.55, 2.2));
  const flankWallGeo = track(new THREE.BoxGeometry(0.5, 11.2, 5.4));

  const bayZPositions = [22, 15, 8, 1, -6];
  bayZPositions.forEach((zPos, idx) => {
    [-6.8, 6.8].forEach((xPos) => {
      const colGroup = new THREE.Group();
      colGroup.position.set(xPos, 0, zPos);

      const plinth = new THREE.Mesh(plinthGeo, materials.ivoryStone);
      plinth.position.y = 0.375;
      plinth.castShadow = true;
      plinth.receiveShadow = true;

      const lowerCollar = new THREE.Mesh(collarGeo, materials.champagneMetal);
      lowerCollar.position.y = 0.82;

      const shaft = new THREE.Mesh(shaftGeo, materials.pearlPlaster);
      shaft.position.y = 5.79;
      shaft.castShadow = true;
      shaft.receiveShadow = true;

      const upperCollar = new THREE.Mesh(collarGeo, materials.champagneMetal);
      upperCollar.position.y = 10.76;

      const capital = new THREE.Mesh(capitalGeo, materials.ivoryStone);
      capital.position.y = 11.1;

      colGroup.add(plinth, lowerCollar, shaft, upperCollar, capital);
      archGroup.add(colGroup);
    });

    if (idx < bayZPositions.length - 1) {
      [-9.6, 9.6].forEach((wallX) => {
        const wall = new THREE.Mesh(flankWallGeo, materials.ivoryStone);
        wall.position.set(wallX, 5.6, zPos - 3.5);
        wall.receiveShadow = true;
        archGroup.add(wall);
      });
    }
  });

  // Kinetic overhead ceiling ribs
  const ribHalfGeo = track(new THREE.BoxGeometry(7.2, 0.42, 0.85));
  const ribTrimGeo = track(new THREE.BoxGeometry(7.25, 0.08, 0.14));
  const ceilingRibs: CeilingRibPair[] = [];

  for (let i = 0; i < 7; i += 1) {
    const z = 22 - i * 4.4;
    const baseY = 10.4;

    const left = new THREE.Group();
    left.position.set(-3.6, baseY, z);
    const lMesh = new THREE.Mesh(ribHalfGeo, materials.pearlPlaster);
    lMesh.castShadow = true;
    const lTrim = new THREE.Mesh(ribTrimGeo, materials.champagneMetal);
    lTrim.position.y = -0.22;
    left.add(lMesh, lTrim);

    const right = new THREE.Group();
    right.position.set(3.6, baseY, z);
    const rMesh = new THREE.Mesh(ribHalfGeo, materials.pearlPlaster);
    rMesh.castShadow = true;
    const rTrim = new THREE.Mesh(ribTrimGeo, materials.champagneMetal);
    rTrim.position.y = -0.22;
    right.add(rMesh, rTrim);

    archGroup.add(left, right);
    ceilingRibs.push({ left, right, baseY, index: i });
  }

  // Monumental Pivot Portal Gates at z = -12
  const portalGateLeft = new THREE.Group();
  const portalGateRight = new THREE.Group();
  portalGateLeft.position.set(-5.8, 0, -12);
  portalGateRight.position.set(5.8, 0, -12);

  const gateLeafGeo = track(new THREE.BoxGeometry(5.75, 11.4, 0.95));
  const gateBrassEdgeGeo = track(new THREE.BoxGeometry(0.18, 11.44, 1.02));
  const gateInlayGeo = track(new THREE.BoxGeometry(2.4, 8.2, 1.0));

  const buildGateLeaf = (isLeft: boolean) => {
    const leafGroup = new THREE.Group();
    const offsetX = isLeft ? 2.88 : -2.88;
    const slab = new THREE.Mesh(gateLeafGeo, materials.ivoryStone);
    slab.position.set(offsetX, 5.7, 0);
    slab.castShadow = true;
    slab.receiveShadow = true;

    const inlay = new THREE.Mesh(gateInlayGeo, materials.pearlPlaster);
    inlay.position.set(offsetX, 5.6, 0.05);

    const brassEdge = new THREE.Mesh(gateBrassEdgeGeo, materials.champagneMetal);
    brassEdge.position.set(isLeft ? 5.75 : -5.75, 5.7, 0);

    const seamAccent = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.08, 11.42, 1.04)),
      materials.anodizedGunmetal,
    );
    seamAccent.position.set(isLeft ? 5.64 : -5.64, 5.7, 0);

    leafGroup.add(slab, inlay, brassEdge, seamAccent);
    return leafGroup;
  };

  portalGateLeft.add(buildGateLeaf(true));
  portalGateRight.add(buildGateLeaf(false));
  archGroup.add(portalGateLeft, portalGateRight);

  // Hero Floating 3D Digital Sculpture (Opening Screen Focal Object, right-of-center at z = 14)
  const heroSculptureGroup = new THREE.Group();
  heroSculptureGroup.position.set(2.55, 3.35, 14.0);
  archGroup.add(heroSculptureGroup);

  const heroOrbCore = new THREE.Mesh(
    track(new THREE.OctahedronGeometry(0.92, 0)),
    materials.champagneMetal,
  );
  heroOrbCore.castShadow = true;

  const heroVioletRingOuter = new THREE.Mesh(
    track(new THREE.TorusGeometry(1.72, 0.085, 20, 72)),
    materials.royalPurpleGlass,
  );
  const heroVioletRingInner = new THREE.Mesh(
    track(new THREE.TorusGeometry(1.3, 0.055, 16, 64)),
    materials.electricVioletAccent,
  );
  heroVioletRingInner.rotation.x = Math.PI / 3;

  const heroPrismRing = new THREE.Mesh(
    track(new THREE.TorusKnotGeometry(0.55, 0.09, 96, 16, 2, 3)),
    materials.polishedChrome,
  );
  heroSculptureGroup.add(heroOrbCore, heroVioletRingOuter, heroVioletRingInner, heroPrismRing);

  // =========================================================================
  // STAGE 02: KINETIC SCULPTURE SANCTUARY (centered at z = -31)
  // =========================================================================
  const abstractGroup = new THREE.Group();
  abstractGroup.position.set(0, 0, -31);
  root.add(abstractGroup);

  const rotundaBase1 = new THREE.Mesh(
    track(new THREE.CylinderGeometry(10.0, 10.4, 0.14, 64)),
    materials.ivoryStone,
  );
  rotundaBase1.position.y = 0.07;
  rotundaBase1.receiveShadow = true;

  const rotundaRing = new THREE.Mesh(
    track(new THREE.TorusGeometry(8.4, 0.06, 12, 96)),
    materials.champagneMetal,
  );
  rotundaRing.rotation.x = Math.PI / 2;
  rotundaRing.position.y = 0.16;

  const rotundaBase2 = new THREE.Mesh(
    track(new THREE.CylinderGeometry(6.2, 6.5, 0.16, 64)),
    materials.pearlPlaster,
  );
  rotundaBase2.position.y = 0.22;
  rotundaBase2.receiveShadow = true;

  abstractGroup.add(rotundaBase1, rotundaRing, rotundaBase2);

  const sculptureCoreGroup = new THREE.Group();
  sculptureCoreGroup.position.set(0, 4.45, 0);
  abstractGroup.add(sculptureCoreGroup);

  const knotMesh = new THREE.Mesh(
    track(new THREE.TorusKnotGeometry(2.0, 0.34, 144, 28, 2, 3)),
    materials.champagneMetal,
  );
  knotMesh.castShadow = true;
  sculptureCoreGroup.add(knotMesh);

  // Outer royal-purple tinted architectural glass orbital ring
  const glassRingGroup = new THREE.Group();
  const glassRing = new THREE.Mesh(
    track(new THREE.TorusGeometry(4.3, 0.23, 24, 96)),
    materials.royalPurpleGlass,
  );
  glassRingGroup.add(glassRing);

  const claspGeo = track(new THREE.BoxGeometry(0.45, 0.7, 0.64));
  const claspTrimGeo = track(new THREE.BoxGeometry(0.5, 0.14, 0.68));
  for (let i = 0; i < 4; i += 1) {
    const angle = (i * Math.PI) / 2 + Math.PI / 4;
    const clasp = new THREE.Group();
    clasp.position.set(Math.cos(angle) * 4.3, Math.sin(angle) * 4.3, 0);
    clasp.rotation.z = angle;
    clasp.add(
      new THREE.Mesh(claspGeo, materials.polishedChrome),
      new THREE.Mesh(claspTrimGeo, materials.champagneMetal),
    );
    glassRingGroup.add(clasp);
  }
  sculptureCoreGroup.add(glassRingGroup);

  // Six brushed-silver crescent blades unfurling smoothly
  const bladeShape = new THREE.Shape();
  bladeShape.moveTo(0, 0);
  bladeShape.quadraticCurveTo(1.2, 0.6, 2.25, 2.05);
  bladeShape.quadraticCurveTo(1.2, 1.4, 0.3, 0.45);
  bladeShape.closePath();
  const bladeGeo = track(
    new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 2,
    }),
  );
  bladeGeo.center();

  const crescentBlades: CrescentBlade[] = [];
  for (let i = 0; i < 6; i += 1) {
    const baseAngle = (i / 6) * Math.PI * 2;
    const pivot = new THREE.Group();
    pivot.rotation.z = baseAngle;
    const bladeMesh = new THREE.Mesh(bladeGeo, materials.brushedSilver);
    bladeMesh.position.set(3.1, 0, (i % 2 === 0 ? 1 : -1) * 0.62);
    bladeMesh.castShadow = true;
    pivot.add(bladeMesh);
    sculptureCoreGroup.add(pivot);
    crescentBlades.push({ pivot, baseAngle });
  }

  // Framing ivory threshold wing walls at z = -46 bordering the transition to violet dusk
  const wingWallGeo = track(new THREE.BoxGeometry(8.5, 11.4, 0.9));
  const wingTrimGeo = track(new THREE.BoxGeometry(0.18, 11.44, 0.98));
  [-1, 1].forEach((side) => {
    const wingWall = new THREE.Mesh(wingWallGeo, materials.ivoryStone);
    wingWall.position.set(side * 12.2, 5.7, -46);
    wingWall.castShadow = true;
    wingWall.receiveShadow = true;

    const wingTrim = new THREE.Mesh(wingTrimGeo, materials.champagneMetal);
    wingTrim.position.set(side * 7.95, 5.7, -46);
    root.add(wingWall, wingTrim);
  });

  // =========================================================================
  // STAGE 03: "THE JOURNEY INTO ZEVAR" — STUDIO BUILDING EXTERIOR & AUTOMATIC DOORS (z = -84)
  // =========================================================================
  const zevarZoneGroup = new THREE.Group();
  root.add(zevarZoneGroup);

  // Two monumental indigo approach portal frames leading to the studio forecourt
  [-54, -67].forEach((zPos, i) => {
    const span = 14.5 + i * 2.2;
    const height = 10.0 + i * 0.6;
    const frameGroup = new THREE.Group();
    frameGroup.position.set(0, 0, zPos);

    const pillarGeo = track(new THREE.BoxGeometry(0.55, height, 0.72));
    const lintelGeo = track(new THREE.BoxGeometry(span + 0.55, 0.42, 0.72));
    const violetStripGeo = track(new THREE.BoxGeometry(span - 0.6, 0.08, 0.18));

    const lPillar = new THREE.Mesh(pillarGeo, materials.deepIndigoMetal);
    lPillar.position.set(-span / 2, height / 2, 0);
    const rPillar = new THREE.Mesh(pillarGeo, materials.deepIndigoMetal);
    rPillar.position.set(span / 2, height / 2, 0);
    const lintel = new THREE.Mesh(lintelGeo, materials.deepIndigoMetal);
    lintel.position.set(0, height, 0);
    const accentStrip = new THREE.Mesh(
      violetStripGeo,
      i === 1 ? materials.magentaHighlight : materials.electricVioletAccent,
    );
    accentStrip.position.set(0, height - 0.24, 0);

    frameGroup.add(lPillar, rPillar, lintel, accentStrip);
    zevarZoneGroup.add(frameGroup);
  });

  // Reflecting water forecourt leading up to the Studio entrance steps
  const forecourtPoolL = new THREE.Mesh(
    track(new THREE.BoxGeometry(6.5, 0.08, 12)),
    materials.waterMirrorPool,
  );
  forecourtPoolL.position.set(-8.6, 0.04, -75.5);
  const forecourtPoolR = new THREE.Mesh(
    track(new THREE.BoxGeometry(6.5, 0.08, 12)),
    materials.waterMirrorPool,
  );
  forecourtPoolR.position.set(8.6, 0.04, -75.5);
  zevarZoneGroup.add(forecourtPoolL, forecourtPoolR);

  // Studio Facade Group anchored at z = -84
  const studioFacade = new THREE.Group();
  studioFacade.position.set(0, 0, -84);
  zevarZoneGroup.add(studioFacade);

  // Elevated stone plaza step
  const entranceStep = new THREE.Mesh(
    track(new THREE.BoxGeometry(28, 0.16, 4.4)),
    materials.deepVioletStone,
  );
  entranceStep.position.set(0, 0.08, 1.4);
  entranceStep.receiveShadow = true;
  studioFacade.add(entranceStep);

  // Flanking Smoked Black Glass Curtain Wall Bays & Champagne Structural Louvers
  const facadeSideGlassGeo = track(new THREE.BoxGeometry(8.2, 10.6, 0.28));
  const facadeOuterWallGeo = track(new THREE.BoxGeometry(2.4, 11.4, 2.2));
  const facadeLouverGeo = track(new THREE.BoxGeometry(0.18, 10.8, 0.68));
  const accentRibGeo = track(new THREE.BoxGeometry(0.1, 10.4, 0.16));

  [-1, 1].forEach((side) => {
    const outerPier = new THREE.Mesh(facadeOuterWallGeo, materials.midnightNavyStone);
    outerPier.position.set(side * 13.8, 5.7, 0);
    outerPier.castShadow = true;
    studioFacade.add(outerPier);

    const glassBay = new THREE.Mesh(facadeSideGlassGeo, materials.smokedBlackGlass);
    glassBay.position.set(side * 8.7, 5.3, 0);
    studioFacade.add(glassBay);

    // Three vertical champagne louvers across each glass curtain wing
    [5.2, 8.6, 12.0].forEach((lx) => {
      const louver = new THREE.Mesh(facadeLouverGeo, materials.champagneMetal);
      louver.position.set(side * lx, 5.4, 0.18);
      louver.castShadow = true;
      studioFacade.add(louver);
    });

    // Subtle royal-violet & cyan edge accent mullions framing the main portal
    const edgeStrip = new THREE.Mesh(
      accentRibGeo,
      side < 0 ? materials.electricVioletAccent : materials.cyanReflectionGlass,
    );
    edgeStrip.position.set(side * 4.72, 5.3, 0.28);
    studioFacade.add(edgeStrip);
  });

  // Upper Smoked Glass Transom Header & Cantilevered Entrance Canopy
  const transomGlass = new THREE.Mesh(
    track(new THREE.BoxGeometry(9.6, 4.1, 0.26)),
    materials.royalPurpleGlass,
  );
  transomGlass.position.set(0, 8.85, 0);
  studioFacade.add(transomGlass);

  const canopySlab = new THREE.Mesh(
    track(new THREE.BoxGeometry(11.6, 0.34, 3.6)),
    materials.anodizedGunmetal,
  );
  canopySlab.position.set(0, 6.95, 1.55);
  canopySlab.castShadow = true;

  const canopyChampagneTrim = new THREE.Mesh(
    track(new THREE.BoxGeometry(11.7, 0.1, 3.7)),
    materials.champagneMetal,
  );
  canopyChampagneTrim.position.set(0, 6.78, 1.55);

  const canopyVioletLight = new THREE.Mesh(
    track(new THREE.BoxGeometry(9.2, 0.06, 0.18)),
    materials.electricVioletAccent,
  );
  canopyVioletLight.position.set(0, 6.72, 3.15);
  studioFacade.add(canopySlab, canopyChampagneTrim, canopyVioletLight);

  // Monumental 3D Extruded "ZEVAR" Emblem Mounted Proudly Above Entrance Canopy
  const zevarMonument = new THREE.Group();
  zevarMonument.position.set(0, 8.85, 1.35);
  studioFacade.add(zevarMonument);

  // Smoked-black fascia backing plate framing the illuminated satin-ivory ZEVAR signage
  const signBackingPlate = new THREE.Mesh(
    track(new THREE.BoxGeometry(8.8, 2.55, 0.2)),
    materials.anodizedGunmetal,
  );
  signBackingPlate.position.set(0, 0.18, -0.28);
  signBackingPlate.castShadow = true;

  const signBackingTrim = new THREE.Mesh(
    track(new THREE.BoxGeometry(8.92, 2.66, 0.14)),
    materials.champagneMetal,
  );
  signBackingTrim.position.set(0, 0.18, -0.34);
  zevarMonument.add(signBackingPlate, signBackingTrim);

  const letterDepth = 0.36;
  const letterGeos = [
    track(createExtrudedLetterZ(letterDepth)),
    track(createExtrudedLetterE(letterDepth)),
    track(createExtrudedLetterV(letterDepth)),
    track(createExtrudedLetterA(letterDepth)),
    track(createExtrudedLetterR(letterDepth)),
  ];
  const letterOffsets = [-2.9, -1.45, 0.0, 1.45, 2.94];
  const letterMaterialPair = [materials.zevarSignFace, materials.champagneMetal];

  letterGeos.forEach((geo, idx) => {
    const letterMesh = new THREE.Mesh(geo, letterMaterialPair);
    letterMesh.position.set(letterOffsets[idx], 0.35, 0);
    letterMesh.scale.setScalar(0.95);
    letterMesh.castShadow = true;
    zevarMonument.add(letterMesh);
  });

  const underlineBar = new THREE.Mesh(
    track(new THREE.BoxGeometry(6.9, 0.09, 0.22)),
    materials.electricVioletAccent,
  );
  underlineBar.position.set(0, -0.74, 0);
  zevarMonument.add(underlineBar);

  // Automatic Double Smoked-Glass Sliding Entrance Doors (Opening Width: 9.2m)
  const studioDoorLeft = new THREE.Group();
  const studioDoorRight = new THREE.Group();
  studioDoorLeft.position.set(0, 0, 0.05);
  studioDoorRight.position.set(0, 0, 0.05);

  const doorPanelGeo = track(new THREE.BoxGeometry(4.56, 6.6, 0.14));
  const doorFrameVertGeo = track(new THREE.BoxGeometry(0.14, 6.64, 0.2));
  const doorHandleGeo = track(new THREE.BoxGeometry(0.08, 1.6, 0.28));

  const buildSlidingDoor = (isLeft: boolean) => {
    const g = new THREE.Group();
    const cx = isLeft ? -2.3 : 2.3;
    const glass = new THREE.Mesh(doorPanelGeo, materials.smokedBlackGlass);
    glass.position.set(cx, 3.35, 0);

    const innerRim = new THREE.Mesh(doorFrameVertGeo, materials.champagneMetal);
    innerRim.position.set(isLeft ? -0.05 : 0.05, 3.35, 0);

    const outerRim = new THREE.Mesh(doorFrameVertGeo, materials.anodizedGunmetal);
    outerRim.position.set(isLeft ? -4.55 : 4.55, 3.35, 0);

    const handle = new THREE.Mesh(doorHandleGeo, materials.polishedChrome);
    handle.position.set(isLeft ? -0.38 : 0.38, 3.1, 0.08);

    g.add(glass, innerRim, outerRim, handle);
    return g;
  };

  studioDoorLeft.add(buildSlidingDoor(true));
  studioDoorRight.add(buildSlidingDoor(false));
  studioFacade.add(studioDoorLeft, studioDoorRight);

  // =========================================================================
  // STAGE 04: INSIDE THE ZEVAR CREATIVE AGENCY STUDIO INTERIOR (z = -85 to -162)
  // =========================================================================
  const studioInterior = new THREE.Group();
  root.add(studioInterior);

  // Studio Interior Smoked-Glass Curtain Side Walls & Acoustic Backings (x = ±11.2)
  const interiorWallLen = 78;
  const wallGeo = track(new THREE.BoxGeometry(0.32, 9.6, interiorWallLen));
  const wallBasePlinthGeo = track(new THREE.BoxGeometry(0.55, 0.45, interiorWallLen));

  [-11.2, 11.2].forEach((wx) => {
    const sideWall = new THREE.Mesh(wallGeo, materials.studioAcousticWall);
    sideWall.position.set(wx, 4.8, -124);
    sideWall.receiveShadow = true;

    const wallBase = new THREE.Mesh(wallBasePlinthGeo, materials.midnightNavyStone);
    wallBase.position.set(wx, 0.225, -124);

    // Illuminated interior glass wainscot partition ribs every 7.5m
    studioInterior.add(sideWall, wallBase);
    for (let zRib = -90; zRib >= -156; zRib -= 7.5) {
      const mullion = new THREE.Mesh(
        track(new THREE.BoxGeometry(0.26, 9.4, 0.22)),
        materials.champagneMetal,
      );
      mullion.position.set(wx < 0 ? wx + 0.2 : wx - 0.2, 4.7, zRib);

      const glassFin = new THREE.Mesh(
        track(new THREE.BoxGeometry(0.85, 8.8, 0.09)),
        zRib % 15 === 0 ? materials.royalPurpleGlass : materials.cyanReflectionGlass,
      );
      glassFin.position.set(wx < 0 ? wx + 0.65 : wx - 0.65, 4.5, zRib);
      studioInterior.add(mullion, glassFin);
    }
  });

  // Recessed Illuminated Architectural Ceiling Baffles (z = -88 to -158)
  const ceilingSlab = new THREE.Mesh(
    track(new THREE.BoxGeometry(23.5, 0.5, 78)),
    materials.midnightNavyStone,
  );
  ceilingSlab.position.set(0, 9.65, -124);
  studioInterior.add(ceilingSlab);

  const baffleGeo = track(new THREE.BoxGeometry(19.6, 0.35, 0.45));
  const coveStripGeo = track(new THREE.BoxGeometry(16.0, 0.07, 0.14));
  for (let bz = -88; bz >= -158; bz -= 4.4) {
    const baffle = new THREE.Mesh(baffleGeo, materials.anodizedGunmetal);
    baffle.position.set(0, 9.25, bz);
    const coveLight = new THREE.Mesh(coveStripGeo, materials.studioCeilingStrip);
    coveLight.position.set(0, 9.06, bz);
    studioInterior.add(baffle, coveLight);
  }

  // Creative Agency Executive Workstations (4 multi-part desks at x = ±5.8, z = -97 & -108)
  const deskTopGeo = track(new THREE.BoxGeometry(3.2, 0.1, 1.35));
  const deskLegGeo = track(new THREE.BoxGeometry(0.08, 0.85, 0.08));
  const monitorStandGeo = track(new THREE.BoxGeometry(0.14, 0.42, 0.14));
  const monitorBaseGeo = track(new THREE.BoxGeometry(0.55, 0.04, 0.32));
  const monitorFrameGeo = track(new THREE.BoxGeometry(1.75, 0.98, 0.06));
  const monitorScreenGeo = track(new THREE.PlaneGeometry(1.66, 0.9));
  const keyboardGeo = track(new THREE.BoxGeometry(0.68, 0.025, 0.24));
  const chairSeatGeo = track(new THREE.BoxGeometry(0.75, 0.1, 0.72));
  const chairBackGeo = track(new THREE.BoxGeometry(0.72, 0.92, 0.1));
  const chairStemGeo = track(new THREE.CylinderGeometry(0.05, 0.05, 0.52, 12));

  const buildWorkstation = (
    x: number,
    z: number,
    rotY: number,
    screenMat: THREE.Material,
  ): THREE.Group => {
    const ws = new THREE.Group();
    ws.position.set(x, 0, z);
    ws.rotation.y = rotY;

    const top = new THREE.Mesh(deskTopGeo, materials.studioWalnutDesk);
    top.position.y = 0.88;
    top.castShadow = true;
    top.receiveShadow = true;

    const topTrim = new THREE.Mesh(
      track(new THREE.BoxGeometry(3.24, 0.03, 1.39)),
      materials.champagneMetal,
    );
    topTrim.position.y = 0.83;

    ws.add(top, topTrim);

    // 4 Chrome Structural Desk Legs
    [
      [-1.45, -0.56],
      [1.45, -0.56],
      [-1.45, 0.56],
      [1.45, 0.56],
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(deskLegGeo, materials.brushedSilver);
      leg.position.set(lx, 0.425, lz);
      ws.add(leg);
    });

    // Dual-aspect Calibrated Studio Monitor
    const mBase = new THREE.Mesh(monitorBaseGeo, materials.anodizedGunmetal);
    mBase.position.set(0, 0.95, -0.22);
    const mStand = new THREE.Mesh(monitorStandGeo, materials.polishedChrome);
    mStand.position.set(0, 1.15, -0.26);
    const mFrame = new THREE.Mesh(monitorFrameGeo, materials.anodizedGunmetal);
    mFrame.position.set(0, 1.56, -0.22);
    mFrame.castShadow = true;
    const mScreen = new THREE.Mesh(monitorScreenGeo, screenMat);
    mScreen.position.set(0, 1.56, -0.185);
    ws.add(mBase, mStand, mFrame, mScreen);

    // Keyboard & Minimal Desk Lamp
    const kb = new THREE.Mesh(keyboardGeo, materials.anodizedGunmetal);
    kb.position.set(0, 0.945, 0.24);
    const lampArm = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.05, 0.48, 0.05)),
      materials.champagneMetal,
    );
    lampArm.position.set(1.18, 1.16, -0.25);
    const lampHead = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.42, 0.04, 0.09)),
      materials.studioCeilingStrip,
    );
    lampHead.position.set(1.02, 1.4, -0.25);
    ws.add(kb, lampArm, lampHead);

    // Minimalist Studio Chair
    const chair = new THREE.Group();
    chair.position.set(0, 0, 0.92);
    const stem = new THREE.Mesh(chairStemGeo, materials.polishedChrome);
    stem.position.y = 0.26;
    const seat = new THREE.Mesh(chairSeatGeo, materials.anodizedGunmetal);
    seat.position.y = 0.54;
    const back = new THREE.Mesh(chairBackGeo, materials.anodizedGunmetal);
    back.position.set(0, 1.0, 0.34);
    back.rotation.x = 0.08;
    chair.add(stem, seat, back);
    ws.add(chair);

    return ws;
  };

  studioInterior.add(
    buildWorkstation(-6.1, -96, 0.62, materials.workstationUiScreenA),
    buildWorkstation(6.1, -96, -0.62, materials.workstationUiScreenB),
    buildWorkstation(-6.1, -108, 0.55, materials.workstationUiScreenB),
    buildWorkstation(6.1, -108, -0.55, materials.workstationUiScreenA),
  );

  // =========================================================================
  // PANORAMIC CAPABILITIES GLASS WALL INSIDE STUDIO (z = -124, x = 2.4)
  // =========================================================================
  const servicesGroup = new THREE.Group();
  servicesGroup.position.set(2.4, 0, -124);
  servicesGroup.rotation.y = -0.24;
  studioInterior.add(servicesGroup);

  const svcStandBase = new THREE.Mesh(
    track(new THREE.BoxGeometry(5.2, 0.45, 1.4)),
    materials.anodizedGunmetal,
  );
  svcStandBase.position.set(0, 0.225, 0);

  const svcStandColL = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.28, 2.2, 0.42)),
    materials.anodizedGunmetal,
  );
  svcStandColL.position.set(-1.95, 1.3, 0);
  const svcStandColR = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.28, 2.2, 0.42)),
    materials.anodizedGunmetal,
  );
  svcStandColR.position.set(1.95, 1.3, 0);
  servicesGroup.add(svcStandBase, svcStandColL, svcStandColR);

  const svcDisplayGroup = new THREE.Group();
  svcDisplayGroup.position.set(0, 4.1, 0.15);
  servicesGroup.add(svcDisplayGroup);

  const svcGlass = new THREE.Mesh(
    track(new THREE.BoxGeometry(7.2, 4.4, 0.22)),
    materials.smokedBlackGlass,
  );
  const svcScreen = new THREE.Mesh(
    track(new THREE.PlaneGeometry(6.75, 4.0)),
    materials.servicesShowcaseScreen,
  );
  svcScreen.position.z = 0.125;

  const svcTopFrame = new THREE.Mesh(
    track(new THREE.BoxGeometry(7.32, 0.08, 0.26)),
    materials.champagneMetal,
  );
  svcTopFrame.position.y = 2.22;
  const svcBotFrame = new THREE.Mesh(
    track(new THREE.BoxGeometry(7.32, 0.08, 0.26)),
    materials.champagneMetal,
  );
  svcBotFrame.position.y = -2.22;

  const svcAccentPane = new THREE.Mesh(
    track(new THREE.BoxGeometry(2.1, 1.35, 0.08)),
    materials.cyanReflectionGlass,
  );
  svcAccentPane.position.set(2.9, -1.0, 0.72);
  svcDisplayGroup.add(svcGlass, svcScreen, svcTopFrame, svcBotFrame, svcAccentPane);

  // =========================================================================
  // STAGE 05: EXECUTIVE CONFERENCE & CALICUT, KERALA ATELIER LOUNGE (z = -142..-156)
  // =========================================================================
  const keralaGroup = new THREE.Group();
  root.add(keralaGroup);

  // Smoked-glass executive conference table offset left (x = -3.4, z = -143)
  const conferenceTable = new THREE.Group();
  conferenceTable.position.set(-3.4, 0, -143);
  conferenceTable.rotation.y = 0.12;
  keralaGroup.add(conferenceTable);

  const confGlassTop = new THREE.Mesh(
    track(new THREE.BoxGeometry(3.4, 0.12, 6.2)),
    materials.smokedBlackGlass,
  );
  confGlassTop.position.y = 0.92;
  confGlassTop.castShadow = true;

  const confChampagneEdge = new THREE.Mesh(
    track(new THREE.BoxGeometry(3.46, 0.04, 6.26)),
    materials.champagneMetal,
  );
  confChampagneEdge.position.y = 0.87;

  const confBase = new THREE.Mesh(
    track(new THREE.BoxGeometry(1.4, 0.86, 4.2)),
    materials.anodizedGunmetal,
  );
  confBase.position.y = 0.43;
  conferenceTable.add(confGlassTop, confChampagneEdge, confBase);

  // Calicut, Kerala Atelier Feature Glass Wall (z = -156, x = -0.6)
  const kFrameSupport = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.45, 2.2, 0.45)),
    materials.anodizedGunmetal,
  );
  kFrameSupport.position.set(-0.6, 1.1, -156);
  const kDisplayFrame = new THREE.Mesh(
    track(new THREE.BoxGeometry(6.6, 4.1, 0.22)),
    materials.smokedBlackGlass,
  );
  kDisplayFrame.position.set(-0.6, 4.15, -156);
  const kDisplayScreen = new THREE.Mesh(
    track(new THREE.PlaneGeometry(6.1, 3.7)),
    materials.keralaAtelierScreen,
  );
  kDisplayScreen.position.set(-0.6, 4.15, -155.875);

  const kPool = new THREE.Mesh(
    track(new THREE.BoxGeometry(9.6, 0.1, 4.4)),
    materials.waterMirrorPool,
  );
  kPool.position.set(-0.6, 0.05, -154.2);
  keralaGroup.add(kFrameSupport, kDisplayFrame, kDisplayScreen, kPool);

  // Rear Studio Glass Exit Frame (z = -163) opening out toward the Portfolio Portal
  const rearPortalFrame = new THREE.Group();
  rearPortalFrame.position.set(0, 0, -163);
  [-7.2, 7.2].forEach((rx) => {
    const post = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.6, 9.6, 0.8)),
      materials.champagneMetal,
    );
    post.position.set(rx, 4.8, 0);
    rearPortalFrame.add(post);
  });
  const rearHeader = new THREE.Mesh(
    track(new THREE.BoxGeometry(15.0, 0.48, 0.8)),
    materials.anodizedGunmetal,
  );
  rearHeader.position.set(0, 9.4, 0);
  rearPortalFrame.add(rearHeader);
  studioInterior.add(rearPortalFrame);

  // =========================================================================
  // STAGE 06: PORTFOLIO HORIZON PORTAL (z = -194)
  // =========================================================================
  const portfolioPortalGroup = new THREE.Group();
  portfolioPortalGroup.position.set(0, 0, -194);
  root.add(portfolioPortalGroup);

  const pBase = new THREE.Mesh(
    track(new THREE.BoxGeometry(16.0, 0.3, 11.0)),
    materials.deepVioletStone,
  );
  pBase.position.y = 0.15;
  pBase.receiveShadow = true;
  portfolioPortalGroup.add(pBase);

  const pArchFrame = new THREE.Mesh(
    track(new THREE.TorusGeometry(6.8, 0.25, 20, 88)),
    materials.champagneMetal,
  );
  pArchFrame.position.set(0, 5.15, -1.6);

  const pGlassRing = new THREE.Mesh(
    track(new THREE.TorusGeometry(5.65, 0.18, 20, 88)),
    materials.royalPurpleGlass,
  );
  pGlassRing.position.set(0, 5.15, -1.1);

  const pSupportL = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.28, 2.4, 0.36)),
    materials.anodizedGunmetal,
  );
  pSupportL.position.set(-1.9, 1.35, 0);
  const pSupportR = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.28, 2.4, 0.36)),
    materials.anodizedGunmetal,
  );
  pSupportR.position.set(1.9, 1.35, 0);

  const pScreenBacking = new THREE.Mesh(
    track(new THREE.BoxGeometry(6.8, 4.25, 0.2)),
    materials.smokedBlackGlass,
  );
  pScreenBacking.position.set(0, 4.2, 0);

  const pScreen = new THREE.Mesh(
    track(new THREE.PlaneGeometry(6.35, 3.85)),
    materials.portfolioGateScreen,
  );
  pScreen.position.set(0, 4.2, 0.115);

  const pBorderTop = new THREE.Mesh(
    track(new THREE.BoxGeometry(6.92, 0.08, 0.24)),
    materials.polishedChrome,
  );
  pBorderTop.position.set(0, 6.34, 0);
  const pBorderBot = new THREE.Mesh(
    track(new THREE.BoxGeometry(6.92, 0.08, 0.24)),
    materials.polishedChrome,
  );
  pBorderBot.position.set(0, 2.06, 0);

  portfolioPortalGroup.add(
    pArchFrame,
    pGlassRing,
    pSupportL,
    pSupportR,
    pScreenBacking,
    pScreen,
    pBorderTop,
    pBorderBot,
  );

  // =========================================================================
  // PER-FRAME TIMELINE & STUDIO DOOR CHOREOGRAPHY
  // =========================================================================
  const update = (
    state: SceneTimelineState,
    elapsedSeconds: number,
    pointerX = 0,
    pointerY = 0,
    isNarrowViewport = false,
  ) => {
    // 0. Hero Floating Sculpture (responsive placement: right-of-center desktop, centered-lower mobile)
    const heroFade = 1 - THREE.MathUtils.smoothstep(state.progress, 0.06, 0.16);
    heroSculptureGroup.visible = heroFade > 0.02;
    if (heroSculptureGroup.visible) {
      const targetX = isNarrowViewport ? 0.15 : 2.55;
      const baseY = isNarrowViewport ? 2.05 : 3.35;
      const baseScale = isNarrowViewport ? 0.72 : 1.0;
      heroSculptureGroup.position.x = targetX;
      heroSculptureGroup.position.y = baseY + Math.sin(elapsedSeconds * 1.15) * 0.22;
      heroSculptureGroup.rotation.y = elapsedSeconds * 0.32 + pointerX * 0.42;
      heroSculptureGroup.rotation.x = Math.sin(elapsedSeconds * 0.7) * 0.14 - pointerY * 0.28;
      heroSculptureGroup.scale.setScalar((0.72 + heroFade * 0.28) * baseScale);
      heroVioletRingOuter.rotation.z = elapsedSeconds * 0.28;
      heroVioletRingOuter.rotation.y = Math.cos(elapsedSeconds * 0.5) * 0.35;
      heroVioletRingInner.rotation.y = -elapsedSeconds * 0.45;
      heroPrismRing.rotation.z = elapsedSeconds * 0.38;
    }

    // 1. Opening Corridor Ribs
    ceilingRibs.forEach((rib) => {
      const wave = THREE.MathUtils.clamp(state.corridorOpen * 1.4 - rib.index * 0.07, 0, 1);
      const ease = wave * wave * (3 - 2 * wave);
      rib.left.position.x = -3.6 - ease * 3.1;
      rib.right.position.x = 3.6 + ease * 3.1;
      rib.left.position.y = rib.baseY + ease * 1.6;
      rib.right.position.y = rib.baseY + ease * 1.6;
      rib.left.rotation.z = ease * 0.22;
      rib.right.rotation.z = -ease * 0.22;
    });

    // 2. Pivot Gates Open
    const gateAngle = state.portalSplit * (Math.PI * 0.46);
    portalGateLeft.rotation.y = gateAngle;
    portalGateRight.rotation.y = -gateAngle;

    // 3. Kinetic Sculpture Rotation (+ subtle pointer reactivity)
    const scrollTwist = state.sculptureReveal * Math.PI * 1.3;
    knotMesh.rotation.y = scrollTwist + elapsedSeconds * 0.24 + pointerX * 0.28;
    knotMesh.rotation.x =
      Math.sin(elapsedSeconds * 0.28 + state.sculptureReveal) * 0.35 - pointerY * 0.2;

    glassRingGroup.rotation.y = -scrollTwist * 0.45 - elapsedSeconds * 0.16;
    glassRingGroup.rotation.x = 0.24 + state.digitalTransition * 0.42;

    crescentBlades.forEach((b, idx) => {
      const unfurl = 0.16 + state.sculptureReveal * 0.92;
      b.pivot.rotation.z = b.baseAngle + elapsedSeconds * 0.1 + state.sculptureReveal * 0.48;
      b.pivot.scale.setScalar(unfurl);
      b.pivot.position.z = Math.sin(elapsedSeconds * 0.6 + idx) * 0.16 * state.sculptureReveal;
    });

    // 4. Exterior Studio "ZEVAR" Emblem & Automatic Sliding Glass Doors
    zevarMonument.position.y = THREE.MathUtils.lerp(8.2, 8.85, state.zevarReveal);
    zevarMonument.scale.setScalar(THREE.MathUtils.lerp(0.9, 1.0, state.zevarReveal));

    const doorTravel = state.doorOpen * 4.5;
    studioDoorLeft.position.x = -doorTravel;
    studioDoorRight.position.x = doorTravel;

    // 5. Studio Capabilities Display Subtle Kinetic Hover
    svcDisplayGroup.position.y = 4.1 + Math.sin(elapsedSeconds * 0.5) * 0.06 * state.servicesReveal;
    svcAccentPane.position.x = 2.9 + (1 - state.servicesReveal) * 0.65;

    // 6. Portfolio Horizon Portal Rotation
    pArchFrame.rotation.z = elapsedSeconds * 0.08 + state.portfolioPortalReveal * 0.5;
    pGlassRing.rotation.z = -elapsedSeconds * 0.1;
    pGlassRing.scale.setScalar(0.92 + state.portfolioPortalReveal * 0.08);
  };

  return {
    root,
    update,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
    },
  };
}
