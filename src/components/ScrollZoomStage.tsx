import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { ChapterItem } from '../data/company';

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function usePrefersReducedMotion(): boolean {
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

interface ScrollZoomStageProps {
  children: (progress: number) => ReactNode;
  id?: string;
  className?: string;
  innerClassName?: string;
  /** Multiplier controlling how long the sticky scene lingers in viewport heights. */
  heightClassName?: string;
}

/**
 * Sticky full-height scroll scene that emits normalized progress (0..1)
 * smoothly as the user scrolls down OR back up — powering TikTok-like zoom depth.
 */
export function ScrollZoomStage({
  children,
  id,
  className = '',
  innerClassName = '',
  heightClassName = 'min-h-[145svh]',
}: ScrollZoomStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(0.5);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = clamp(-rect.top / scrollable, 0, 1);
      setProgress(raw);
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
  }, [reducedMotion]);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`relative ${reducedMotion ? 'min-h-[100svh]' : heightClassName} ${className}`}
    >
      <div
        className={`sticky top-0 flex min-h-[100svh] items-center justify-center overflow-hidden ${innerClassName}`}
      >
        {children(reducedMotion ? 0.5 : progress)}
      </div>
    </section>
  );
}

interface ScrollZoomRevealProps {
  children: ReactNode;
  className?: string;
  /** Subtle zoom range: starts scaled down and eases to 1.0 near viewport center. */
  minScale?: number;
  maxScale?: number;
  /** When true, slightly zooms past 1.0 as it leaves upward. */
  zoomOutOnExit?: boolean;
}

/**
 * Lightweight GPU-composited scroll-zoom wrapper for normal flow blocks & cards.
 * Responds reversibly when scrolling both down and up.
 */
export function ScrollZoomReveal({
  children,
  className = '',
  minScale = 0.92,
  maxScale = 1,
  zoomOutOnExit = true,
}: ScrollZoomRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const center = rect.top + rect.height * 0.5;
      // -1 = far below viewport, 0 = centered, +1 = far above viewport
      const delta = clamp((vh * 0.52 - center) / (vh * 0.72), -1, 1);

      let scale = maxScale;
      let opacity = 1;
      let translateY = 0;

      if (delta < 0) {
        const enter = easeOutCubic(1 + delta); // 0 -> 1 as it approaches center
        scale = minScale + (maxScale - minScale) * enter;
        opacity = 0.35 + 0.65 * enter;
        translateY = (1 - enter) * 28;
      } else if (zoomOutOnExit) {
        const exit = delta; // 0 -> 1 as it leaves above
        scale = maxScale + exit * 0.035;
        opacity = 1 - exit * 0.32;
        translateY = -exit * 14;
      }

      el.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
      el.style.opacity = opacity.toFixed(3);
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
  }, [reducedMotion, minScale, maxScale, zoomOutOnExit]);

  return (
    <div ref={ref} className={`zoom-layer ${className}`}>
      {children}
    </div>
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
 * Minimal side rail indicator on wide screens for instant chapter jumping.
 */
export function ChapterNav({ chapters }: ChapterNavProps) {
  const [activeId, setActiveId] = useState(chapters[0]?.id ?? '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { threshold: [0.2, 0.45, 0.7], rootMargin: '-15% 0px -25% 0px' },
    );

    for (const chapter of chapters) {
      const node = document.getElementById(chapter.id);
      if (node) observer.observe(node);
    }

    return () => observer.disconnect();
  }, [chapters]);

  const isDarkSection = activeId === 'inicio' || activeId === 'destaque';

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
            aria-label={`Ir para ${chapter.label}`}
            aria-current={isActive ? 'true' : undefined}
            className="group flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2DD4BF]"
          >
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-medium transition-all duration-200 ${
                isActive
                  ? isDarkSection
                    ? 'translate-x-0 bg-white/10 text-[#5EEAD4] opacity-100'
                    : 'translate-x-0 bg-[#0B1422] text-white opacity-100'
                  : 'translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 ' +
                    (isDarkSection ? 'bg-white/10 text-slate-200' : 'bg-slate-200 text-[#0B1422]')
              }`}
            >
              {chapter.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-200 ${
                isActive
                  ? 'h-2.5 w-2.5 bg-[#2DD4BF] shadow-[0_0_12px_rgba(45,212,191,0.8)]'
                  : isDarkSection
                    ? 'h-1.5 w-1.5 bg-white/35 group-hover:bg-white/80'
                    : 'h-1.5 w-1.5 bg-slate-400/70 group-hover:bg-[#0B1422]'
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
