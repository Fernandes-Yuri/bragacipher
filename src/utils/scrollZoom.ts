export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function easeOutCubic(t: number): number {
  const clamped = clamp(t, 0, 1);
  return 1 - Math.pow(1 - clamped, 3);
}

export function easeInCubic(t: number): number {
  const clamped = clamp(t, 0, 1);
  return clamped * clamped * clamped;
}

export interface StageMotionOptions {
  /** Scene starts at scale=1, opacity=1 at progress=0 (used for top Hero scene). */
  startFocused?: boolean;
  /** Scene stays at scale=1, opacity=1 at the end instead of zooming/fading out (used for final Contact scene). */
  holdOnExit?: boolean;
  /** Normalized progress where entry zoom finishes and focus plateau begins. */
  enterEnd?: number;
  /** Normalized progress where focus plateau ends and exit zoom-through begins. */
  exitStart?: number;
  /** Starting scale at progress=0 when startFocused is false. */
  enterScale?: number;
  /** Ending scale at progress=1 when holdOnExit is false. */
  exitScale?: number;
  /** Starting opacity at progress=0 when startFocused is false. */
  enterOpacity?: number;
  /** Ending opacity at progress=1 when holdOnExit is false. */
  exitOpacity?: number;
  /** Starting vertical offset (px) at progress=0 when startFocused is false. */
  enterY?: number;
  /** Ending vertical offset (px) at progress=1 when holdOnExit is false. */
  exitY?: number;
}

export interface StageMotionState {
  scale: number;
  opacity: number;
  translateY: number;
  glowScale: number;
  glowOpacity: number;
  gridScale: number;
  gridOpacity: number;
  phase: 'entering' | 'focused' | 'exiting';
}

/**
 * Computes 3-act camera choreography (zoom-in -> stable focus plateau -> zoom-through exit)
 * from normalized sticky scroll progress (0..1).
 */
export function computeStageMotion(
  rawProgress: number,
  options: StageMotionOptions = {},
): StageMotionState {
  const progress = clamp(rawProgress, 0, 1);
  const {
    startFocused = false,
    holdOnExit = false,
    enterEnd = 0.32,
    exitStart = 0.72,
    enterScale = 0.82,
    exitScale = 1.1,
    enterOpacity = 0.16,
    exitOpacity = 0.14,
    enterY = 42,
    exitY = -32,
  } = options;

  if (startFocused) {
    if (holdOnExit) {
      return {
        scale: 1,
        opacity: 1,
        translateY: 0,
        glowScale: 1,
        glowOpacity: 0.55,
        gridScale: 1,
        gridOpacity: 0.65,
        phase: 'focused',
      };
    }

    const scale = 1 + progress * (exitScale - 0.96);
    const fadeProgress = clamp((progress - 0.34) / 0.66, 0, 1);
    const opacity = clamp(1 - fadeProgress * (1 - exitOpacity + 0.08), 0, 1);
    const translateY = progress === 0 ? 0 : -progress * Math.abs(exitY * 1.3);
    const glowScale = 0.92 + progress * 0.52;
    const glowOpacity = clamp(0.58 - progress * 0.3, 0, 1);
    const gridScale = 1 + progress * 0.18;
    const gridOpacity = clamp(0.72 - progress * 0.52, 0.14, 1);

    return {
      scale,
      opacity,
      translateY,
      glowScale,
      glowOpacity,
      gridScale,
      gridOpacity,
      phase: progress < 0.34 ? 'focused' : 'exiting',
    };
  }

  const safeEnterEnd = clamp(enterEnd, 0.05, 0.6);
  const safeExitStart = clamp(exitStart, safeEnterEnd + 0.08, 0.95);

  if (progress < safeEnterEnd) {
    const t = easeOutCubic(progress / safeEnterEnd);
    return {
      scale: enterScale + (1 - enterScale) * t,
      opacity: enterOpacity + (1 - enterOpacity) * t,
      translateY: (1 - t) * enterY,
      glowScale: 0.74 + 0.31 * t,
      glowOpacity: 0.16 + 0.54 * t,
      gridScale: 0.94 + 0.06 * t,
      gridOpacity: 0.18 + 0.42 * t,
      phase: 'entering',
    };
  }

  if (progress <= safeExitStart || holdOnExit) {
    const plateauSpan = Math.max(0.01, safeExitStart - safeEnterEnd);
    const plateauT = clamp((progress - safeEnterEnd) / plateauSpan, 0, 1);
    return {
      scale: 1,
      opacity: 1,
      translateY: 0,
      glowScale: 1.05 + plateauT * 0.1,
      glowOpacity: 0.7,
      gridScale: 1 + plateauT * 0.04,
      gridOpacity: 0.6,
      phase: 'focused',
    };
  }

  const exitT = easeInCubic((progress - safeExitStart) / (1 - safeExitStart));
  return {
    scale: 1 + (exitScale - 1) * exitT,
    opacity: 1 - (1 - exitOpacity) * exitT,
    translateY: exitT === 0 ? 0 : exitY * exitT,
    glowScale: 1.15 + 0.25 * exitT,
    glowOpacity: clamp(0.7 - 0.5 * exitT, 0.12, 1),
    gridScale: 1.04 + 0.12 * exitT,
    gridOpacity: clamp(0.6 - 0.42 * exitT, 0.12, 1),
    phase: 'exiting',
  };
}

export interface LayerMotionOptions {
  /** Delay offset (0..0.22) for staggered multi-plane depth on entry. */
  stagger?: number;
  startFocused?: boolean;
  holdOnExit?: boolean;
  enterScale?: number;
  exitScale?: number;
}

/**
 * Secondary layer motion for staggered cards/headers inside a ScrollZoomStage.
 */
export function computeLayerMotion(
  rawProgress: number,
  options: LayerMotionOptions = {},
): { scale: number; opacity: number; translateY: number } {
  const {
    stagger = 0,
    startFocused = false,
    holdOnExit = false,
    enterScale = 0.88,
    exitScale = 1.06,
  } = options;

  const safeStagger = clamp(stagger, 0, 0.22);
  const state = computeStageMotion(rawProgress, {
    startFocused,
    holdOnExit,
    enterEnd: 0.28 + safeStagger,
    exitStart: 0.74,
    enterScale,
    exitScale,
    enterOpacity: 0.12,
    exitOpacity: 0.18,
    enterY: 32 + safeStagger * 80,
    exitY: -24,
  });

  if (!startFocused && rawProgress < safeStagger * 0.45) {
    return {
      scale: enterScale,
      opacity: 0.12,
      translateY: 32 + safeStagger * 80,
    };
  }

  return {
    scale: state.scale,
    opacity: state.opacity,
    translateY: state.translateY,
  };
}

export interface FlowViewportMetrics {
  rectTop: number;
  rectBottom: number;
  viewportHeight: number;
  startFocused?: boolean;
  holdOnExit?: boolean;
}

/**
 * Adaptive camera motion for tall sections (e.g. small mobile screens) where
 * natural vertical scroll prevents clipping while keeping entry/exit zoom depth.
 */
export function computeFlowStageMotion(metrics: FlowViewportMetrics): StageMotionState {
  const vh = Math.max(1, metrics.viewportHeight);
  const { rectTop, rectBottom, startFocused = false, holdOnExit = false } = metrics;

  if (!startFocused && rectTop > vh * 0.18) {
    const rawEnter = clamp((vh * 0.96 - rectTop) / (vh * 0.78), 0, 1);
    const t = easeOutCubic(rawEnter);
    return {
      scale: 0.86 + 0.14 * t,
      opacity: 0.2 + 0.8 * t,
      translateY: (1 - t) * 34,
      glowScale: 0.8 + 0.25 * t,
      glowOpacity: 0.2 + 0.5 * t,
      gridScale: 0.95 + 0.05 * t,
      gridOpacity: 0.2 + 0.4 * t,
      phase: t < 0.99 ? 'entering' : 'focused',
    };
  }

  if (!holdOnExit && rectBottom < vh * 0.76) {
    const rawExit = clamp((vh * 0.76 - rectBottom) / (vh * 0.68), 0, 1);
    const t = easeInCubic(rawExit);
    return {
      scale: 1 + 0.07 * t,
      opacity: 1 - 0.78 * t,
      translateY: -24 * t,
      glowScale: 1.05 + 0.2 * t,
      glowOpacity: clamp(0.7 - 0.48 * t, 0.14, 1),
      gridScale: 1 + 0.1 * t,
      gridOpacity: clamp(0.6 - 0.4 * t, 0.14, 1),
      phase: 'exiting',
    };
  }

  return {
    scale: 1,
    opacity: 1,
    translateY: 0,
    glowScale: 1.05,
    glowOpacity: 0.7,
    gridScale: 1,
    gridOpacity: 0.6,
    phase: 'focused',
  };
}

export interface ChapterScrollTargetInput {
  sectionTop: number;
  sectionHeight: number;
  viewportHeight: number;
  headerOffset?: number;
  isSticky: boolean;
  startFocused?: boolean;
  focusProgress?: number;
}

/**
 * Calculates the exact window.scrollY so jumping to a chapter lands directly
 * inside its 1.0x focus plateau instead of its faded-out entry threshold.
 */
export function computeChapterScrollTarget(input: ChapterScrollTargetInput): number {
  const {
    sectionTop,
    sectionHeight,
    viewportHeight,
    headerOffset = 64,
    isSticky,
    startFocused = false,
    focusProgress = 0.44,
  } = input;

  if (startFocused) {
    return Math.max(0, sectionTop);
  }

  if (!isSticky) {
    return Math.max(0, sectionTop - headerOffset);
  }

  const scrollable = Math.max(0, sectionHeight - viewportHeight);
  return Math.max(0, Math.round(sectionTop + scrollable * clamp(focusProgress, 0, 1)));
}
