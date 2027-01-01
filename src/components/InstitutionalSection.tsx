import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { computeLayerMotion } from '../utils/scrollZoom';
import { ScrollZoomStage } from './ScrollZoomStage';

export function InstitutionalSection() {
  const [copiedCnpj, setCopiedCnpj] = useState(false);

  const handleCopyCnpj = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.cnpj);
    } catch {
      // Fallback for restricted clipboard contexts
    }
    setCopiedCnpj(true);
    window.setTimeout(() => setCopiedCnpj(false), 2500);
  };

  return (
    <ScrollZoomStage
      id="institucional"
      heightClassName="min-h-[150svh]"
      glowPosition="52% 50%"
      showGrid
      className="border-t border-white/5 bg-gradient-to-b from-[#07101E] via-[#091526] to-[#060E1B] text-white"
      innerClassName="px-6 pt-16 pb-10"
    >
      {({ progress, motion, isSticky }) => {
        const ledgerMotion = isSticky
          ? computeLayerMotion(progress, {
              stagger: 0.06,
              enterScale: 0.86,
              exitScale: 1.08,
            })
          : motion;

        return (
          <div className="mx-auto w-full max-w-6xl">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div
                className="zoom-layer lg:col-span-5"
                style={{
                  transform: `translate3d(0, ${motion.translateY.toFixed(1)}px, 0) scale(${motion.scale.toFixed(3)})`,
                  opacity: motion.opacity,
                }}
              >
                <p className="inline-flex items-center gap-2 rounded-full border border-[#2DD4BF]/30 bg-[#138A7B]/15 px-3 py-1 text-xs font-semibold text-[#5EEAD4]">
                  Institucional
                </p>
                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Dados oficiais da empresa.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  {COMPANY_INFO.institutionalNote}
                </p>
              </div>

              <div
                className="zoom-layer lg:col-span-7"
                style={{
                  transform: `translate3d(0, ${ledgerMotion.translateY.toFixed(1)}px, 0) scale(${ledgerMotion.scale.toFixed(3)})`,
                  opacity: ledgerMotion.opacity,
                }}
              >
                <dl className="divide-y divide-white/10 rounded-[26px] border border-white/12 bg-[#0D1A2B]/85 px-6 shadow-[0_28px_80px_rgba(0,0,0,0.5)] backdrop-blur-md sm:px-8">
                  <div className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-3 sm:gap-6">
                    <dt className="text-sm font-medium text-slate-400">Nome Fantasia</dt>
                    <dd className="text-sm font-semibold text-white sm:col-span-2">
                      {COMPANY_INFO.brandName}
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-3 sm:gap-6">
                    <dt className="text-sm font-medium text-slate-400">Razão Social</dt>
                    <dd className="text-sm font-semibold text-white sm:col-span-2">
                      {COMPANY_INFO.legalName}
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 items-center gap-2 py-4 sm:grid-cols-3 sm:gap-6">
                    <dt className="text-sm font-medium text-slate-400">CNPJ</dt>
                    <dd className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
                      <span className="font-mono text-sm font-medium text-[#5EEAD4] tabular-nums">
                        {COMPANY_INFO.cnpj}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyCnpj}
                        className="inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-white/30 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                      >
                        {copiedCnpj ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#5EEAD4]" aria-hidden="true" />
                            <span>Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
                            <span>Copiar</span>
                          </>
                        )}
                      </button>
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-3 sm:gap-6">
                    <dt className="text-sm font-medium text-slate-400">GitHub</dt>
                    <dd className="text-sm sm:col-span-2">
                      <a
                        href={COMPANY_INFO.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono font-medium text-white underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#5EEAD4] hover:decoration-[#2DD4BF]"
                      >
                        {COMPANY_INFO.githubHandle}
                      </a>
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-3 sm:gap-6">
                    <dt className="text-sm font-medium text-slate-400">Legislação &amp; Foro</dt>
                    <dd className="text-sm leading-relaxed text-slate-300 sm:col-span-2">
                      {COMPANY_INFO.jurisdictionNote}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        );
      }}
    </ScrollZoomStage>
  );
}
