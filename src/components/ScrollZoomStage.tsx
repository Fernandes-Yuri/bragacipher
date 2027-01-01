import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import type { ChapterItem } from '../data/company';
import {
  clamp,
  computeChapterScrollTarget,
  computeFlowStageMotion,
  computeStageMotion,
  type StageMotionOptions,
  type StageMotionState,
} from '../utils/scrollZoom';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(media.matches);

    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * Smoothly scrolls to a chapter's 1.0x focus plateau (when sticky) or top offset (when flow),
 * preventing anchor jumps from landing on progress=0 where the stage is still zoomed out.
 */
export function scrollToChapter(
  chapterId: string,
  event?: MouseEvent<HTMLAnchorElement>,
): void {
  const target = document.getElementById(chapterId);
  if (!target) return;

  event?.preventDefault();

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rect = target.getBoundingClientRect();
  const sectionTop = rect.top + window.scrollY;
  const sectionHeight = target.offsetHeight;
  const viewportHeight = window.innerHeight || 1;

  const isSticky = target.dataset.stageMode === 'sticky' && !reduced;
  const startFocused = target.dataset.startFocused === 'true';

  const destinationY = computeChapterScrollTarget({
    sectionTop,
    sectionHeight,
    viewportHeight,
    headerOffset: 64,
    isSticky,
    startFocused,
    focusProgress: 0.44,
  });

  if (window.location.hash !== `#${chapterId}`) {
    window.history.pushState(null, '', `#${chapterId}`);
  }

  window.scrollTo({
    top: destinationY,
    behavior: reduced ? 'auto' : 'smooth',
  });
}

export interface StageRenderContext {
  progress: number;
  motion: StageMotionState;
  isSticky: boolean;
  reducedMotion: boolean;
}

interface ScrollZoomStageProps {
  children: (ctx: StageRenderContext) => ReactNode;
  id?: string;
  className?: string;
  innerClassName?: string;
  /** Scroll runway height when sticky mode is active. */
  heightClassName?: string;
  /** Camera motion preset options. */
  motionOptions?: StageMotionOptions;
  /** Ambient radial glow placement & tint for chapter-to-chapter spatial variety. */
  glowPosition?: string;
  /** Whether to display the subtle perspective grid behind this scene. */
  showGrid?: boolean;
}

const RESTING_MOTION: StageMotionState = {
  scale: 1,
  opacity: 1,
  translateY: 0,
  glowScale: 1,
  glowOpacity: 0.45,
  gridScale: 1,
  gridOpacity: 0.45,
  phase: 'focused',
};

/**
 * Full-site scroll-zoom stage.
 * - Uses full sticky 100svh camera staging whenever content fits comfortably in the viewport.
 * - Automatically switches to unclipped responsive scroll-through zoom when content is taller
 *   than the viewport (e.g. compact mobile screens), guaranteeing zero clipped controls or text.
 */
export function ScrollZoomStage({
  children,
  id,
  className = '',
  innerClassName = '',
  heightClassName = 'min-h-[152svh]',
  motionOptions,
  glowPosition = '50% 44%',
  showGrid = false,
}: ScrollZoomStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const startFocused = Boolean(motionOptions?.startFocused);
  const holdOnExit = Boolean(motionOptions?.holdOnExit);

  const [fitsViewport, setFitsViewport] = useState(true);
  const [progress, setProgress] = useState(startFocused ? 0 : 0.5);
  const [flowMotion, setFlowMotion] = useState<StageMotionState>(RESTING_MOTION);

  useEffect(() => {
    if (reducedMotion) {
      setFitsViewport(false);
      return;
    }

    const contentEl = contentRef.current;
    if (!contentEl) return;

    const checkFit = () => {
      const vh = window.innerHeight || 800;
      // Leave breathing room for 64px sticky header + vertical safety margin
      const maxStickyContentHeight = Math.max(320, vh - 84);
      const measured = contentEl.scrollHeight;
      setFitsViewport(measured <= maxStickyContentHeight);
    };

    checkFit();

    const ro = new ResizeObserver(checkFit);
    ro.observe(contentEl);
    window.addEventListener('resize', checkFit, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', checkFit);
    };
  }, [reducedMotion]);

  const isSticky = !reducedMotion && fitsViewport;

  useEffect(() => {
    if (reducedMotion) {
      setProgress(0.5);
      setFlowMotion(RESTING_MOTION);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;

      // Skip state churn when far off-screen, clamping cleanly to boundary state
      if (rect.bottom < -vh * 0.75) {
        if (isSticky) {
          setProgress((prev) => (prev === 1 ? prev : 1));
        }
        return;
      }
      if (rect.top > vh * 1.75) {
        if (isSticky) {
          setProgress((prev) => (prev === 0 ? prev : 0));
        }
        return;
      }

      if (isSticky) {
        const scrollable = Math.max(1, el.offsetHeight - vh);
        const next = clamp(-rect.top / scrollable, 0, 1);
        setProgress((prev) => (Math.abs(next - prev) < 0.0015 ? prev : next));
      } else {
        const nextFlow = computeFlowStageMotion({
          rectTop: rect.top,
          rectBottom: rect.bottom,
          viewportHeight: vh,
          startFocused,
          holdOnExit,
        });
        setFlowMotion((prev) => {
          if (
            Math.abs(prev.scale - nextFlow.scale) < 0.0015 &&
            Math.abs(prev.opacity - nextFlow.opacity) < 0.002 &&
            Math.abs(prev.translateY - nextFlow.translateY) < 0.4
          ) {
            return prev;
          }
          return nextFlow;
        });
      }
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [reducedMotion, isSticky, startFocused, holdOnExit]);

  const motion: StageMotionState = reducedMotion
    ? RESTING_MOTION
    : isSticky
      ? computeStageMotion(progress, motionOptions)
      : flowMotion;

  return (
    <section
      id={id}
      ref={sectionRef}
      data-stage-mode={isSticky ? 'sticky' : 'flow'}
      data-start-focused={startFocused ? 'true' : 'false'}
      className={`relative overflow-x-clip ${isSticky ? heightClassName : 'py-20 sm:py-24'} ${className}`}
    >
      <div
        className={
          isSticky
            ? `sticky top-0 flex min-h-[100svh] items-center justify-center overflow-hidden ${innerClassName}`
            : `relative flex w-full items-center justify-center ${innerClassName}`
        }
      >
        {/* Ambient radial depth glow synchronized with stage camera */}
        <div
          aria-hidden="true"
          className="zoom-layer pointer-events-none absolute inset-0"
          style={{
            opacity: motion.glowOpacity,
            transform: `scale(${motion.glowScale.toFixed(3)})`,
            background: `radial-gradient(circle at ${glowPosition}, rgba(20, 184, 166, 0.22), rgba(19, 138, 123, 0.07) 36%, transparent 68%)`,
          }}
        />

        {showGrid && (
          <div
            aria-hidden="true"
            className="stage-grid stage-grid-fade pointer-events-none absolute inset-0"
            style={{
              transform: `scale(${motion.gridScale.toFixed(3)})`,
              opacity: motion.gridOpacity,
            }}
          />
        )}

        <div ref={contentRef} className="relative z-10 w-full">
          {children({
            progress: reducedMotion ? 0.5 : progress,
            motion,
            isSticky,
            reducedMotion,
          })}
        </div>
      </div>
    </section>
  );
}

/**
 * Top hairline scroll progress bar integrated with the sticky header.
 */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const bar = barRef.current;
      if (!bar) return;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = clamp(window.scrollY / maxScroll, 0, 1);
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white/5"
    >
      <div
        ref={barRef}
        className="h-full origin-left bg-gradient-to-r from-[#138A7B] via-[#2DD4BF] to-[#5EEAD4]"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}

interface ChapterNavProps {
  chapters: ChapterItem[];
}

/**
 * Side rail chapter indicator on wide screens, unified on the full dark stage
 * and wired to scroll directly into each chapter's 1.0x focus plateau.
 */
export function ChapterNav({ chapters }: ChapterNavProps) {
  const [activeId, setActiveId] = useState(chapters[0]?.id ?? '');

  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const probeY = (window.innerHeight || 800) * 0.45;
      let matched = chapters[0]?.id ?? '';

      for (const chapter of chapters) {
        const node = document.getElementById(chapter.id);
        if (!node) continue;
        const rect = node.getBoundingClientRect();
        if (rect.top <= probeY) {
          matched = chapter.id;
        }
      }

      setActiveId((prev) => (prev === matched ? prev : matched));
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [chapters]);

  return (
    <nav
      aria-label="Capítulos da página"
      className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      {chapters.map((chapter) => {
        const isActive = activeId === chapter.id;
        return (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            onClick={(event) => scrollToChapter(chapter.id, event)}
            aria-label={`Ir para ${chapter.label}`}
            aria-current={isActive ? 'true' : undefined}
            className="group flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2DD4BF]"
          >
            <span
              className={`rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-xs transition-all duration-200 ${
                isActive
                  ? 'translate-x-0 bg-[#138A7B]/30 text-[#5EEAD4] opacity-100 ring-1 ring-[#2DD4BF]/35'
                  : 'translate-x-1 bg-white/10 text-slate-200 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
              }`}
            >
              {chapter.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-200 ${
                isActive
                  ? 'h-2.5 w-2.5 bg-[#2DD4BF] shadow-[0_0_12px_rgba(45,212,191,0.85)]'
                  : 'h-1.5 w-1.5 bg-white/35 group-hover:bg-white/80'
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
