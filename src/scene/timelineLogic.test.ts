import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CINEMATIC_STAGES,
  clamp01,
  evaluateTimeline,
  getStageForProgress,
  smoothstep,
} from './timelineLogic';

test('clamp01 clamps out-of-range and non-finite inputs', () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(0.42), 0.42);
  assert.equal(clamp01(1.8), 1);
  assert.equal(clamp01(Number.NaN), 0);
});

test('smoothstep returns bounded monotonic ramp', () => {
  assert.equal(smoothstep(0.2, 0.8, 0.1), 0);
  assert.ok(Math.abs(smoothstep(0.2, 0.8, 0.5) - 0.5) < 1e-12);
  assert.equal(smoothstep(0.2, 0.8, 0.9), 1);
});

test('CINEMATIC_STAGES covers 0..1 contiguously across 6 streamlined stages', () => {
  assert.equal(CINEMATIC_STAGES.length, 6);
  assert.equal(CINEMATIC_STAGES[0].start, 0);
  assert.equal(CINEMATIC_STAGES[CINEMATIC_STAGES.length - 1].end, 1);

  for (let i = 1; i < CINEMATIC_STAGES.length; i += 1) {
    assert.equal(CINEMATIC_STAGES[i].start, CINEMATIC_STAGES[i - 1].end);
  }
});

test('getStageForProgress resolves all 6 stages including studio entry and interior', () => {
  assert.equal(getStageForProgress(0.0).stage.slug, 'architecture');
  assert.equal(getStageForProgress(0.23).stage.slug, 'sculpture');
  assert.equal(getStageForProgress(0.44).stage.slug, 'zevar');
  assert.equal(getStageForProgress(0.64).stage.slug, 'services');
  assert.equal(getStageForProgress(0.81).stage.slug, 'kerala');
  assert.equal(getStageForProgress(0.96).stage.slug, 'portfolio');
});

test('evaluateTimeline moves camera smoothly forward along -Z without jumps or wall collisions', () => {
  let prevZ = Number.POSITIVE_INFINITY;
  for (let i = 0; i <= 50; i += 1) {
    const state = evaluateTimeline(i / 50);
    assert.ok(state.cameraPosition.z < prevZ);
    assert.ok(state.cameraFov >= 43 && state.cameraFov <= 52);
    // Doors must be substantially open by the time camera reaches entrance z = -84
    if (Math.abs(state.cameraPosition.z - -84) < 6) {
      assert.ok(state.doorOpen > 0.7);
    }
    prevZ = state.cameraPosition.z;
  }
});

test('studio door opens smoothly between exterior arrival and interior entry', () => {
  assert.equal(evaluateTimeline(0.35).doorOpen, 0);
  const stage3Mid = evaluateTimeline(0.44);
  assert.ok(stage3Mid.doorOpen > 0.35 && stage3Mid.doorOpen < 0.7);
  assert.ok(evaluateTimeline(0.49).doorOpen > 0.3 && evaluateTimeline(0.49).doorOpen < 0.95);
  assert.equal(evaluateTimeline(0.6).doorOpen, 1);
  assert.equal(evaluateTimeline(0.32).darkAtmosphereFactor, 1);
});

test('concise overlay beats never overlap simultaneously', () => {
  const sHero = evaluateTimeline(0.0);
  const sZevar = evaluateTimeline(0.44);
  const sServices = evaluateTimeline(0.66);
  const sPortfolio = evaluateTimeline(0.96);

  assert.ok(sHero.heroTextReveal > 0.9 && sZevar.zevarTextReveal > 0.9);
  assert.equal(sHero.zevarTextReveal, 0);
  assert.equal(sZevar.servicesTextReveal, 0);
  assert.ok(sServices.servicesTextReveal > 0.8 && sServices.portfolioPromptReveal === 0);
  assert.ok(sPortfolio.portfolioPromptReveal > 0.9);
});
