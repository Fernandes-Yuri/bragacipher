import { ArrowUpRight, Github, Globe, Lock, ShieldCheck, Smartphone } from 'lucide-react';
import type { SoftwareProduct } from '../data/company';
import { ScrollZoomStage } from './ScrollZoomStage';

interface CidoSpotlightSectionProps {
  product: SoftwareProduct;
  onSelectProduct: (product: SoftwareProduct) => void;
}

const SPECS = [
  { icon: Smartphone, label: 'Plataforma', value: 'Android nativo' },
  { icon: Lock, label: 'Banco local', value: 'Room + SQLCipher' },
  { icon: ShieldCheck, label: 'Backup opcional', value: 'Argon2id + AES-256-GCM' },
];

export function CidoSpotlightSection({
  product,
  onSelectProduct,
}: CidoSpotlightSectionProps) {
  return (
    <ScrollZoomStage
      id="destaque"
      heightClassName="min-h-[160svh]"
      className="border-t border-white/5 bg-gradient-to-b from-[#050911] via-[#091525] to-[#0B1422] text-white"
      innerClassName="px-6 py-20"
    >
      {(progress) => {
        // Classic TikTok-style zoom-in -> hold -> zoom-out curve
        const clampedIn = Math.min(1, progress / 0.42);
        const easedIn = 1 - Math.pow(1 - clampedIn, 3);
        const exitAmount = Math.max(0, (progress - 0.72) / 0.28);

        const cardScale = 0.8 + easedIn * 0.2 + exitAmount * 0.08;
        const cardOpacity = 0.2 + easedIn * 0.8 - exitAmount * 0.5;
        const cardY = (1 - easedIn) * 44 - exitAmount * 28;
        const glowScale = 0.75 + easedIn * 0.45 + exitAmount * 0.25;

        return (
          <div className="relative mx-auto w-full max-w-5xl">
            <div
              aria-hidden="true"
              className="zoom-layer pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#14B8A6]/20 blur-[110px] sm:h-[520px] sm:w-[640px]"
              style={{
                transform: `translate(-50%, -50%) scale(${glowScale.toFixed(3)})`,
                opacity: Math.max(0.15, cardOpacity * 0.85),
              }}
            />

            <div
              className="zoom-layer relative overflow-hidden rounded-[28px] border border-white/12 bg-[#0D1A2B]/85 p-7 shadow-[0_32px_90px_rgba(0,0,0,0.55)] backdrop-blur-md sm:p-11"
              style={{
                transform: `translate3d(0, ${cardY.toFixed(1)}px, 0) scale(${cardScale.toFixed(3)})`,
                opacity: Math.max(0, cardOpacity),
              }}
            >
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium">
                    <span className="rounded-full bg-[#138A7B]/25 px-3 py-1 text-[#5EEAD4] ring-1 ring-[#2DD4BF]/35">
                      Destaque atual
                    </span>
                    <span className="text-slate-400">{product.statusLabel}</span>
                    {product.license && (
                      <span className="font-mono text-slate-400">· {product.license}</span>
                    )}
                  </div>

                  <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                    Cido
                  </h2>
                  <p className="mt-1.5 font-display text-lg font-medium text-[#5EEAD4] sm:text-xl">
                    Finanças pessoais offline e open source.
                  </p>

                  <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                    {product.summary}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    {product.websiteUrl && (
                      <a
                        href={product.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#138A7B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0E6F63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                      >
                        <Globe className="h-4 w-4" aria-hidden="true" />
                        <span>{product.websiteLabel ?? 'Acessar site'}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}

                    {product.repoUrl && (
                      <a
                        href={product.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        <span>GitHub</span>
                        <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 text-sm font-medium text-slate-300 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-[#2DD4BF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                    >
                      <span>Ficha técnica</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="space-y-3 lg:col-span-5">
                  {SPECS.map((spec) => {
                    const Icon = spec.icon;
                    return (
                      <div
                        key={spec.label}
                        className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                      >
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#138A7B]/20 text-[#5EEAD4]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-slate-400">{spec.label}</p>
                          <p className="mt-0.5 font-mono text-sm font-medium text-white">
                            {spec.value}
                          </p>
                        </div>
                      </div>
                    );
                  })}

                  {product.packageName && (
                    <div className="rounded-2xl border border-[#2DD4BF]/20 bg-[#138A7B]/10 px-4 py-3 text-xs text-slate-300">
                      Pacote Android:{' '}
                      <span className="font-mono font-medium text-[#5EEAD4]">
                        {product.packageName}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      }}
    </ScrollZoomStage>
  );
}
