import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeChapterScrollTarget,
  computeFlowStageMotion,
  computeLayerMotion,
  computeStageMotion,
} from './scrollZoom';

test('computeStageMotion zooms in smoothly, holds stable at focus plateau, and zooms through on exit', () => {
  const atStart = computeStageMotion(0);
  assert.equal(atStart.phase, 'entering');
  assert.ok(atStart.scale < 0.85);
  assert.ok(atStart.opacity < 0.2);
  assert.ok(atStart.translateY > 30);

  const midEntry = computeStageMotion(0.16);
  assert.ok(midEntry.scale > atStart.scale && midEntry.scale < 1);
  assert.ok(midEntry.opacity > atStart.opacity && midEntry.opacity < 1);

  const plateauStart = computeStageMotion(0.35);
  const plateauEnd = computeStageMotion(0.68);
  assert.equal(plateauStart.phase, 'focused');
  assert.equal(plateauEnd.phase, 'focused');
  assert.equal(plateauStart.scale, 1);
  assert.equal(plateauEnd.scale, 1);
  assert.equal(plateauStart.opacity, 1);
  assert.equal(plateauEnd.opacity, 1);
  assert.equal(plateauStart.translateY, 0);

  const atExit = computeStageMotion(1);
  assert.equal(atExit.phase, 'exiting');
  assert.ok(atExit.scale > 1.08);
  assert.ok(atExit.opacity < 0.2);
  assert.ok(atExit.translateY < -20);
});

test('computeStageMotion respects startFocused for hero and holdOnExit for final contact scene', () => {
  const heroTop = computeStageMotion(0, { startFocused: true });
  assert.equal(heroTop.scale, 1);
  assert.equal(heroTop.opacity, 1);
  assert.equal(heroTop.translateY, 0);

  const heroExit = computeStageMotion(1, { startFocused: true });
  assert.ok(heroExit.scale > 1.1);
  assert.ok(heroExit.opacity < 0.3);

  const contactEnd = computeStageMotion(1, { holdOnExit: true });
  assert.equal(contactEnd.phase, 'focused');
  assert.equal(contactEnd.scale, 1);
  assert.equal(contactEnd.opacity, 1);
  assert.equal(contactEnd.translateY, 0);
});

test('computeLayerMotion staggers child layers on entry and stabilizes on plateau', () => {
  const earlyProgress = 0.14;
  const lead = computeLayerMotion(earlyProgress, { stagger: 0 });
  const trailing = computeLayerMotion(earlyProgress, { stagger: 0.14 });
  assert.ok(lead.scale > trailing.scale);
  assert.ok(lead.opacity > trailing.opacity);

  const focusedLead = computeLayerMotion(0.55, { stagger: 0 });
  const focusedTrailing = computeLayerMotion(0.55, { stagger: 0.14 });
  assert.equal(focusedLead.scale, 1);
  assert.equal(focusedTrailing.scale, 1);
});

test('computeFlowStageMotion provides zoom-in, readable body plateau, and zoom-out for tall mobile sections', () => {
  const entering = computeFlowStageMotion({
    rectTop: 720,
    rectBottom: 1920,
    viewportHeight: 800,
  });
  assert.equal(entering.phase, 'entering');
  assert.ok(entering.scale < 0.95);

  const readingBody = computeFlowStageMotion({
    rectTop: -200,
    rectBottom: 900,
    viewportHeight: 800,
  });
  assert.equal(readingBody.phase, 'focused');
  assert.equal(readingBody.scale, 1);
  assert.equal(readingBody.opacity, 1);

  const exiting = computeFlowStageMotion({
    rectTop: -1100,
    rectBottom: 120,
    viewportHeight: 800,
  });
  assert.equal(exiting.phase, 'exiting');
  assert.ok(exiting.scale > 1.04);
  assert.ok(exiting.opacity < 0.5);

  const heldExit = computeFlowStageMotion({
    rectTop: -1100,
    rectBottom: 120,
    viewportHeight: 800,
    holdOnExit: true,
  });
  assert.equal(heldExit.scale, 1);
  assert.equal(heldExit.opacity, 1);
});

test('computeChapterScrollTarget lands sticky scenes inside their focus plateau', () => {
  const heroTarget = computeChapterScrollTarget({
    sectionTop: 0,
    sectionHeight: 1400,
    viewportHeight: 900,
    isSticky: true,
    startFocused: true,
  });
  assert.equal(heroTarget, 0);

  const stickyChapterTarget = computeChapterScrollTarget({
    sectionTop: 2000,
    sectionHeight: 1400,
    viewportHeight: 900,
    isSticky: true,
    focusProgress: 0.44,
  });
  // scrollable = 500 -> 2000 + 500 * 0.44 = 2220
  assert.equal(stickyChapterTarget, 2220);

  const flowChapterTarget = computeChapterScrollTarget({
    sectionTop: 2000,
    sectionHeight: 1400,
    viewportHeight: 900,
    headerOffset: 64,
    isSticky: false,
  });
  assert.equal(flowChapterTarget, 1936);
});
