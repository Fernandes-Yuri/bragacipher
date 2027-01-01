import { Code2, Globe, Lock, Smartphone } from 'lucide-react';
import { ENGINEERING_CAPABILITIES } from '../data/company';
import { computeLayerMotion } from '../utils/scrollZoom';
import { ScrollZoomStage } from './ScrollZoomStage';

const ICONS = [Smartphone, Globe, Lock, Code2];

export function EngineeringSection() {
  return (
    <ScrollZoomStage
      id="engenharia"
      heightClassName="min-h-[158svh]"
      glowPosition="26% 50%"
      className="border-t border-white/5 bg-gradient-to-b from-[#060D1A] via-[#081424] to-[#07101E] text-white"
      innerClassName="px-6 pt-16 pb-10"
    >
      {({ progress, motion, isSticky }) => (
        <div className="mx-auto w-full max-w-6xl">
          <div
            className="zoom-layer max-w-2xl"
            style={{
              transform: `translate3d(0, ${motion.translateY.toFixed(1)}px, 0) scale(${motion.scale.toFixed(3)})`,
              opacity: motion.opacity,
            }}
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-[#2DD4BF]/30 bg-[#138A7B]/15 px-3 py-1 text-xs font-semibold text-[#5EEAD4]">
              Engenharia
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Quatro princípios que guiam cada projeto.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {ENGINEERING_CAPABILITIES.map((cap, i) => {
              const Icon = ICONS[i % ICONS.length];
              const cardMotion = isSticky
                ? computeLayerMotion(progress, {
                    stagger: 0.04 + i * 0.035,
                    enterScale: 0.85,
                    exitScale: 1.08,
                  })
                : motion;

              return (
                <div
                  key={cap.index}
                  className={`zoom-layer ${cap.wide ? 'md:col-span-2' : 'md:col-span-1'}`}
                  style={{
                    transform: `translate3d(0, ${cardMotion.translateY.toFixed(1)}px, 0) scale(${cardMotion.scale.toFixed(3)})`,
                    opacity: cardMotion.opacity,
                  }}
                >
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0D1A2B]/80 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.42)] backdrop-blur-md transition-colors duration-150 hover:border-[#2DD4BF]/40 sm:p-7">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#138A7B]/20 text-[#5EEAD4] ring-1 ring-[#2DD4BF]/30">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-medium text-slate-400 tabular-nums">
                        {cap.index}
                      </span>
                    </div>

                    <div className="mt-5">
                      <h3 className="font-display text-xl font-bold tracking-tight text-white">
                        {cap.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                        {cap.summary}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </ScrollZoomStage>
  );
}
