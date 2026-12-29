import { Code2, Globe, Lock, Smartphone } from 'lucide-react';
import { ENGINEERING_CAPABILITIES } from '../data/company';
import { ScrollZoomReveal } from './ScrollZoomStage';

const ICONS = [Smartphone, Globe, Lock, Code2];

export function EngineeringSection() {
  return (
    <section id="engenharia" className="border-b border-slate-200/80 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollZoomReveal minScale={0.95} zoomOutOnExit={false}>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#138A7B]">Engenharia</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1422] sm:text-4xl">
              Quatro princípios que guiam cada projeto.
            </h2>
          </div>
        </ScrollZoomReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ENGINEERING_CAPABILITIES.map((cap, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <ScrollZoomReveal
                key={cap.index}
                minScale={0.92}
                className={cap.wide ? 'md:col-span-2' : 'md:col-span-1'}
              >
                <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 transition-colors duration-150 hover:border-[#138A7B]/40">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1422] text-[#5EEAD4]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-medium text-slate-400 tabular-nums">
                      {cap.index}
                    </span>
                  </div>

                  <div className="mt-6">
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#0B1422]">
                      {cap.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {cap.summary}
                    </p>
                  </div>
                </div>
              </ScrollZoomReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
