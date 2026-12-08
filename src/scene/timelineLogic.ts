export interface Vec3Tuple {
  x: number;
  y: number;
  z: number;
}

export type StageSlug =
  | 'architecture'
  | 'sculpture'
  | 'zevar'
  | 'services'
  | 'kerala'
  | 'portfolio';

export interface StageDefinition {
  id: number;
  slug: StageSlug;
  indexLabel: string;
  title: string;
  captionHeadline: string;
  subtitle: string;
  start: number;
  end: number;
  jumpTarget: number;
}

export interface SceneTimelineState {
  progress: number;
  activeStageIndex: number;
  activeStage: StageDefinition;
  cameraPosition: Vec3Tuple;
  cameraTarget: Vec3Tuple;
  cameraFov: number;
  // Architectural & Sculptural Opening
  corridorOpen: number;
  portalSplit: number;
  sculptureReveal: number;
  digitalTransition: number;
  // ZEVAR Studio Approach, Automatic Glass Entrance & Interior Journey
  zevarReveal: number;
  doorOpen: number;
  interiorProgress: number;
  zevarPortalPass: number;
  // Services, Kerala Atelier & Portfolio Portal Finale
  servicesReveal: number;
  keralaReveal: number;
  portfolioPortalReveal: number;
  // Concise docked caption beats
  heroTextReveal: number;
  zevarTextReveal: number;
  servicesTextReveal: number;
  portfolioPromptReveal: number;
  // Atmosphere controls
  darkAtmosphereFactor: number;
  violetAtmosphereFactor: number;
  fogDensity: number;
  lightIntensityScale: number;
}

/**
 * Concise 6-stage scroll choreography (~480vh runway) combining the architectural
 * corridor, kinetic sculpture, and "THE JOURNEY INTO ZEVAR" glass studio entrance.
 */
export const CINEMATIC_STAGES: readonly StageDefinition[] = [
  {
    id: 1,
    slug: 'architecture',
    indexLabel: '01',
    title: 'Architectural Entry',
    captionHeadline: 'Digital Experiences That Move Businesses Forward.',
    subtitle: 'Obsidian colonnades and floating purple geometry frame the studio threshold.',
    start: 0.0,
    end: 0.14,
    jumpTarget: 0.0,
  },
  {
    id: 2,
    slug: 'sculpture',
    indexLabel: '02',
    title: 'Kinetic Form',
    captionHeadline: 'Sculptural Precision Meets Digital Motion.',
    subtitle: 'Architectural monolith gates part to reveal chrome and royal-violet sculpture.',
    start: 0.14,
    end: 0.32,
    jumpTarget: 0.23,
  },
  {
    id: 3,
    slug: 'zevar',
    indexLabel: '03',
    title: 'The Journey Into ZEVAR',
    captionHeadline: 'Enter the World of ZEVAR.',
    subtitle: 'Smoked-glass studio doors part as architecture welcomes you inside.',
    start: 0.32,
    end: 0.54,
    jumpTarget: 0.44,
  },
  {
    id: 4,
    slug: 'services',
    indexLabel: '04',
    title: 'Inside ZEVAR Studio',
    captionHeadline: 'Custom Websites, Shopify Stores, Redesign & Marketing.',
    subtitle: 'Inside the creative studio where engineering and commerce converge.',
    start: 0.54,
    end: 0.74,
    jumpTarget: 0.64,
  },
  {
    id: 5,
    slug: 'kerala',
    indexLabel: '05',
    title: 'Calicut Atelier',
    captionHeadline: 'Calicut, Kerala · Built for India & Global Partners.',
    subtitle: 'Executive studio lounge serving brands across India, UAE, UK, USA, and Australia.',
    start: 0.74,
    end: 0.88,
    jumpTarget: 0.81,
  },
  {
    id: 6,
    slug: 'portfolio',
    indexLabel: '06',
    title: 'Selected Works',
    captionHeadline: 'Explore Eight Verified Client Launches Below.',
    subtitle: 'Step through the portfolio portal into the asymmetric 3D showcase.',
    start: 0.88,
    end: 1.0,
    jumpTarget: 0.96,
  },
] as const;

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  if (edge0 === edge1) return x >= edge1 ? 1 : 0;
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function smootherstep(edge0: number, edge1: number, x: number): number {
  if (edge0 === edge1) return x >= edge1 ? 1 : 0;
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function catmullRomValue(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  );
}

export function sampleSpline(points: readonly Vec3Tuple[], progress: number): Vec3Tuple {
  const t = clamp01(progress);
  const count = points.length;
  if (count === 0) return { x: 0, y: 0, z: 0 };
  if (count === 1) return { ...points[0] };

  const scaled = t * (count - 1);
  const idx = Math.min(Math.floor(scaled), count - 2);
  const localT = scaled - idx;

  const p0 = points[Math.max(0, idx - 1)];
  const p1 = points[idx];
  const p2 = points[Math.min(count - 1, idx + 1)];
  const p3 = points[Math.min(count - 1, idx + 2)];

  return {
    x: catmullRomValue(p0.x, p1.x, p2.x, p3.x, localT),
    y: catmullRomValue(p0.y, p1.y, p2.y, p3.y, localT),
    z: catmullRomValue(p0.z, p1.z, p2.z, p3.z, localT),
  };
}

/**
 * Continuous collision-free spline along -Z:
 * - Curves gracefully around the Stage 02 Kinetic Sculpture (z = -31)
 * - Centers cleanly in front of the ZEVAR Glass Studio Facade (z = -84)
 * - Glides through the automated parting entrance doors into the creative studio interior (-88..-154)
 * - Exits toward the Portfolio Horizon Portal (z = -194)
 */
const CAMERA_PATH_POINTS: readonly Vec3Tuple[] = [
  { x: 0.0, y: 3.15, z: 24.0 },    // 0.00 - Corridor opening
  { x: 0.45, y: 3.45, z: 6.0 },    // 0.125 - Pivot gate split approach
  { x: 3.2, y: 4.15, z: -22.5 },   // 0.25 - Sweeping wide around Kinetic Sculpture (zero ring clipping)
  { x: 0.2, y: 3.65, z: -50.0 },   // 0.375 - Entering violet twilight plaza
  { x: 0.0, y: 3.25, z: -72.0 },   // 0.50 - Facing "ZEVAR" Glass Studio Facade (doors opening)
  { x: -0.4, y: 2.95, z: -96.0 },  // 0.625 - Threshold passed: inside creative workstation gallery
  { x: -2.2, y: 3.1, z: -126.0 },  // 0.75 - Gliding down left aisle cleanly beside Capabilities Glass Wall
  { x: 1.25, y: 3.2, z: -142.0 },  // 0.875 - Executive Conference & Calicut Atelier Lounge
  { x: 0.0, y: 3.85, z: -176.0 },  // 1.00 - Portfolio Horizon Portal
];

const CAMERA_TARGET_POINTS: readonly Vec3Tuple[] = [
  { x: 0.0, y: 3.4, z: -8.0 },
  { x: 0.0, y: 3.85, z: -24.0 },
  { x: 0.0, y: 4.25, z: -32.0 },
  { x: 0.0, y: 4.1, z: -84.0 },
  { x: 0.0, y: 3.7, z: -96.0 },
  { x: 0.8, y: 3.2, z: -124.0 },
  { x: -0.6, y: 3.5, z: -152.0 },
  { x: -0.6, y: 3.6, z: -156.0 },
  { x: 0.0, y: 4.25, z: -196.0 },
];

export function getStageForProgress(progress: number): { index: number; stage: StageDefinition } {
  const t = clamp01(progress);
  for (let i = 0; i < CINEMATIC_STAGES.length; i += 1) {
    const stage = CINEMATIC_STAGES[i];
    if (t < stage.end || i === CINEMATIC_STAGES.length - 1) {
      return { index: i, stage };
    }
  }
  return { index: 0, stage: CINEMATIC_STAGES[0] };
}

export function evaluateTimeline(rawProgress: number): SceneTimelineState {
  const progress = clamp01(rawProgress);
  const { index: activeStageIndex, stage: activeStage } = getStageForProgress(progress);

  const cameraPosition = sampleSpline(CAMERA_PATH_POINTS, progress);
  const cameraTarget = sampleSpline(CAMERA_TARGET_POINTS, progress);

  const fovPulse = Math.sin(smoothstep(0.1, 0.86, progress) * Math.PI) * 3.4;
  const cameraFov = lerp(45, 44, smoothstep(0.35, 1.0, progress)) + fovPulse;

  const corridorOpen = smootherstep(0.05, 0.2, progress);
  const portalSplit = smootherstep(0.1, 0.24, progress);
  const sculptureReveal = smootherstep(0.14, 0.31, progress);
  const digitalTransition = smootherstep(0.26, 0.42, progress);

  const zevarReveal = smootherstep(0.32, 0.46, progress);
  // Sliding glass studio doors smoothly part as visitor approaches & passes z = -84
  const doorOpen = smootherstep(0.36, 0.53, progress);
  const interiorProgress = smootherstep(0.51, 0.86, progress);
  const zevarPortalPass = smootherstep(0.53, 0.65, progress);

  const servicesReveal = smootherstep(0.56, 0.72, progress);
  const keralaReveal = smootherstep(0.74, 0.87, progress);
  const portfolioPortalReveal = smootherstep(0.88, 0.98, progress);

  // Clean non-overlapping docked caption beats
  const heroTextReveal = 1 - smootherstep(0.05, 0.14, progress);
  const zevarTextReveal =
    smootherstep(0.33, 0.42, progress) * (1 - smootherstep(0.53, 0.59, progress));
  const servicesTextReveal =
    smootherstep(0.58, 0.65, progress) * (1 - smootherstep(0.73, 0.79, progress));
  const portfolioPromptReveal = smootherstep(0.86, 0.93, progress);

  // Continuous deep obsidian -> royal violet -> midnight studio dark theme grading
  const darkAtmosphereFactor = 0.82 + smootherstep(0.18, 0.32, progress) * 0.18;
  const violetAtmosphereFactor =
    0.35 + smootherstep(0.14, 0.38, progress) * 0.35 + smootherstep(0.42, 0.92, progress) * 0.3;
  const fogDensity = lerp(0.011, 0.0068, digitalTransition);
  const lightIntensityScale = lerp(1.16, 1.06, smootherstep(0.18, 0.32, progress));

  return {
    progress,
    activeStageIndex,
    activeStage,
    cameraPosition,
    cameraTarget,
    cameraFov,
    corridorOpen,
    portalSplit,
    sculptureReveal,
    digitalTransition,
    zevarReveal,
    doorOpen,
    interiorProgress,
    zevarPortalPass,
    servicesReveal,
    keralaReveal,
    portfolioPortalReveal,
    heroTextReveal,
    zevarTextReveal,
    servicesTextReveal,
    portfolioPromptReveal,
    darkAtmosphereFactor,
    violetAtmosphereFactor,
    fogDensity,
    lightIntensityScale,
  };
}
