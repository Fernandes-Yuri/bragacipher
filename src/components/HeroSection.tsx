import { ArrowDown, ArrowUpRight, Github } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { ScrollZoomStage } from './ScrollZoomStage';

export function HeroSection() {
  return (
    <ScrollZoomStage
      id="inicio"
      heightClassName="min-h-[155svh]"
      className="bg-[#050911] text-white"
      innerClassName="px-6 pt-16 pb-10"
    >
      {(progress) => {
        // Gentle zoom-through as user scrolls from top (0) toward exit (1)
        const contentScale = 1 + progress * 0.14;
        const contentOpacity = 1 - Math.max(0, progress - 0.35) * 1.45;
        const contentY = -progress * 42;

        const logoScale = 0.96 + progress * 0.34;
        const logoOpacity = 1 - Math.max(0, progress - 0.5) * 1.75;

        const glowScale = 0.9 + progress * 0.55;
        const glowOpacity = 0.55 - progress * 0.25;

        return (
          <>
            {/* Ambient radial glow that expands with scroll */}
            <div
              aria-hidden="true"
              className="zoom-layer pointer-events-none absolute inset-0"
              style={{
                opacity: Math.max(0, glowOpacity),
                transform: `scale(${glowScale.toFixed(3)})`,
                background:
                  'radial-gradient(circle at 50% 38%, rgba(20, 184, 166, 0.30), rgba(19, 138, 123, 0.10) 34%, transparent 66%)',
              }}
            />

            {/* Subtle perspective grid */}
            <div
              aria-hidden="true"
              className="stage-grid stage-grid-fade pointer-events-none absolute inset-0"
              style={{
                transform: `scale(${(1 + progress * 0.18).toFixed(3)})`,
                opacity: Math.max(0.15, 0.75 - progress * 0.55),
              }}
            />

            <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center text-center">
              <div
                className="zoom-layer animate-float-slow mb-7"
                style={{
                  transform: `scale(${logoScale.toFixed(3)})`,
                  opacity: Math.max(0, logoOpacity),
                }}
              >
                <div className="relative rounded-[28px] p-1 ring-1 ring-[#2DD4BF]/35 shadow-[0_0_80px_rgba(20,184,166,0.28)]">
                  <picture>
                    <source srcSet={COMPANY_INFO.logoSrc} type="image/webp" />
                    <img
                      src={COMPANY_INFO.logoFallbackSrc}
                      alt="Logotipo da Braga Tech"
                      width={112}
                      height={112}
                      className="h-24 w-24 rounded-3xl object-cover sm:h-28 sm:w-28"
                    />
                  </picture>
                </div>
              </div>

              <div
                className="zoom-layer max-w-4xl"
                style={{
                  transform: `translate3d(0, ${contentY.toFixed(1)}px, 0) scale(${contentScale.toFixed(3)})`,
                  opacity: Math.max(0, contentOpacity),
                }}
              >
                <p className="inline-flex items-center gap-2 rounded-full border border-[#2DD4BF]/30 bg-[#138A7B]/15 px-3.5 py-1 text-xs font-medium tracking-wide text-[#5EEAD4]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2DD4BF]" aria-hidden="true" />
                  <span>Estúdio independente · Android &amp; Web</span>
                </p>

                <h1 className="mt-6 font-display text-[clamp(2.5rem,6.5vw,5rem)] font-extrabold leading-[1.03] tracking-tight text-white">
                  Software nativo.{' '}
                  <span className="bg-gradient-to-r from-[#2DD4BF] via-[#5EEAD4] to-white bg-clip-text text-transparent">
                    Privacidade de fábrica.
                  </span>
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  Aplicativos Android e plataformas web desenvolvidos pela Braga Tech com foco
                  em desempenho, código aberto e controle real dos seus dados.
                </p>

                <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                  <a
                    href="#destaque"
                    className="inline-flex min-h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#138A7B] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_32px_rgba(19,138,123,0.45)] transition-colors duration-150 hover:bg-[#0E6F63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                  >
                    <span>Explorar destaque</span>
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={COMPANY_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white backdrop-blur-xs transition-colors duration-150 hover:border-white/30 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Scroll depth cue */}
              <div
                aria-hidden="true"
                className="mt-14 flex flex-col items-center gap-2 text-xs text-slate-400 transition-opacity duration-200"
                style={{ opacity: Math.max(0, 1 - progress * 3.5) }}
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                  Role para mergulhar
                </span>
                <span className="animate-pulse-line block h-10 w-px bg-gradient-to-b from-[#2DD4BF] to-transparent" />
              </div>
            </div>
          </>
        );
      }}
    </ScrollZoomStage>
  );
}
