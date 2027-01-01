import { useState } from 'react';
import { ArrowUpRight, Github, Globe } from 'lucide-react';
import { PORTFOLIO_PRODUCTS, type SoftwareProduct } from '../data/company';
import {
  countProductsByFilter,
  filterPortfolioProducts,
  type PortfolioFilter,
} from '../utils/portfolio';
import { computeLayerMotion } from '../utils/scrollZoom';
import { ScrollZoomStage } from './ScrollZoomStage';

interface PortfolioSectionProps {
  onSelectProduct: (product: SoftwareProduct) => void;
  onRequestSupport: (product: SoftwareProduct) => void;
}

export function PortfolioSection({
  onSelectProduct,
  onRequestSupport,
}: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('all');

  const counts = countProductsByFilter(PORTFOLIO_PRODUCTS);
  const visibleProducts = filterPortfolioProducts(PORTFOLIO_PRODUCTS, activeFilter);

  const filterButtons: { id: PortfolioFilter; label: string; count: number }[] = [
    { id: 'all', label: 'Todos', count: counts.all },
    { id: 'development', label: 'Em desenvolvimento', count: counts.development },
    { id: 'published', label: 'Em produção', count: counts.published },
  ];

  return (
    <ScrollZoomStage
      id="portfolio"
      heightClassName="min-h-[162svh]"
      glowPosition="74% 34%"
      showGrid
      className="border-t border-white/5 bg-gradient-to-b from-[#0B1422] via-[#081221] to-[#060D1A] text-white"
      innerClassName="px-6 pt-16 pb-10"
    >
      {({ progress, motion, isSticky }) => (
        <div className="mx-auto w-full max-w-6xl">
          <div
            className="zoom-layer flex flex-col justify-between gap-5 md:flex-row md:items-end"
            style={{
              transform: `translate3d(0, ${motion.translateY.toFixed(1)}px, 0) scale(${motion.scale.toFixed(3)})`,
              opacity: motion.opacity,
            }}
          >
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#2DD4BF]/30 bg-[#138A7B]/15 px-3 py-1 text-xs font-semibold text-[#5EEAD4]">
                Portfólio
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Produtos e frentes em atividade.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                Filtre por estágio para acessar ficha técnica, código-fonte ou suporte direto.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filtrar portfólio por estágio"
              className="inline-flex flex-wrap gap-1 self-start rounded-xl border border-white/10 bg-white/[0.04] p-1 backdrop-blur-xs md:self-auto"
            >
              {filterButtons.map((btn) => {
                const isSelected = activeFilter === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveFilter(btn.id)}
                    className={`min-h-10 shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF] ${
                      isSelected
                        ? 'bg-[#138A7B] text-white shadow-[0_0_20px_rgba(19,138,123,0.45)]'
                        : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                    }`}
                  >
                    {btn.label}{' '}
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isSelected ? 'text-[#CCFBF1]' : 'text-slate-400'
                      }`}
                    >
                      ({btn.count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            data-testid="portfolio-list"
            className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-12"
          >
            {visibleProducts.map((product, index) => {
              const isFeatured = Boolean(product.featured);
              const cardMotion = isSticky
                ? computeLayerMotion(progress, {
                    stagger: 0.05 + index * 0.04,
                    enterScale: 0.86,
                    exitScale: 1.08,
                  })
                : motion;

              return (
                <div
                  key={product.id}
                  className={`zoom-layer ${isFeatured ? 'lg:col-span-12' : 'lg:col-span-6'}`}
                  style={{
                    transform: `translate3d(0, ${cardMotion.translateY.toFixed(1)}px, 0) scale(${cardMotion.scale.toFixed(3)})`,
                    opacity: cardMotion.opacity,
                  }}
                >
                  <article
                    className={`flex h-full flex-col justify-between rounded-2xl border p-6 backdrop-blur-md transition-all duration-200 sm:p-7 ${
                      isFeatured
                        ? 'border-[#2DD4BF]/35 bg-[#0D1A2B]/90 shadow-[0_28px_80px_rgba(0,0,0,0.5)] hover:border-[#2DD4BF]/60 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10'
                        : 'border-white/10 bg-[#0D1A2B]/75 shadow-[0_20px_50px_rgba(0,0,0,0.35)] hover:border-white/25 hover:bg-[#0F1E33]/85'
                    }`}
                  >
                    <div className={isFeatured ? 'lg:col-span-8' : ''}>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                        <span className="font-semibold text-[#5EEAD4]">
                          {product.statusLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{product.platform}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.category}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                        {product.name}
                      </h3>

                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
                        {product.summary}
                      </p>

                      {product.packageName && (
                        <p className="mt-3 font-mono text-xs text-[#5EEAD4]/90 tabular-nums">
                          {product.packageName}
                          {product.license ? ` · ${product.license}` : ''}
                        </p>
                      )}
                    </div>

                    <div
                      className={`mt-5 flex flex-col justify-between gap-3.5 border-t border-white/10 pt-4 ${
                        isFeatured
                          ? 'lg:col-span-4 lg:mt-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8'
                          : ''
                      }`}
                    >
                      {(product.websiteUrl || product.repoUrl) && (
                        <div className="flex flex-wrap gap-2">
                          {product.websiteUrl && (
                            <a
                              href={product.websiteUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#138A7B] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0E6F63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                            >
                              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{product.websiteLabel ?? 'Site oficial'}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}

                          {product.repoUrl && (
                            <a
                              href={product.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-white/30 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                            >
                              <Github className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
                              <span>{product.repoLabel ?? 'GitHub'}</span>
                            </a>
                          )}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          aria-label={`Ver detalhes de ${product.name}`}
                          onClick={() => onSelectProduct(product)}
                          className="inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.08] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#2DD4BF]/50 hover:bg-[#138A7B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                        >
                          <span>Ficha técnica</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          aria-label={`Solicitar suporte para ${product.name}`}
                          onClick={() => onRequestSupport(product)}
                          className="inline-flex min-h-10 shrink-0 items-center whitespace-nowrap text-xs font-medium text-slate-300 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-[#2DD4BF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2DD4BF]"
                        >
                          Suporte
                        </button>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </ScrollZoomStage>
  );
}
