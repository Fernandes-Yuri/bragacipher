import { useState } from 'react';
import { ArrowUpRight, Github, Globe } from 'lucide-react';
import { PORTFOLIO_PRODUCTS, type SoftwareProduct } from '../data/company';
import {
  countProductsByFilter,
  filterPortfolioProducts,
  type PortfolioFilter,
} from '../utils/portfolio';
import { ScrollZoomReveal } from './ScrollZoomStage';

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
    <section
      id="portfolio"
      className="relative rounded-t-[32px] border-b border-slate-200/80 bg-[#F8FAFC] py-20 lg:py-24 -mt-8 z-10 shadow-[0_-24px_60px_rgba(5,9,17,0.35)]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <ScrollZoomReveal minScale={0.95} zoomOutOnExit={false}>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#138A7B]">Portfólio</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1422] sm:text-4xl">
                Produtos e frentes em atividade.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Filtre por estágio para acessar ficha técnica, código-fonte ou suporte direto.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filtrar portfólio por estágio"
              className="inline-flex flex-wrap gap-1 self-start rounded-xl bg-slate-200/75 p-1 md:self-auto"
            >
              {filterButtons.map((btn) => {
                const isSelected = activeFilter === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveFilter(btn.id)}
                    className={`min-h-10 shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138A7B] ${
                      isSelected
                        ? 'bg-[#0B1422] text-white shadow-xs'
                        : 'text-slate-600 hover:text-[#0B1422]'
                    }`}
                  >
                    {btn.label}{' '}
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isSelected ? 'text-[#5EEAD4]' : 'text-slate-400'
                      }`}
                    >
                      ({btn.count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollZoomReveal>

        <div
          data-testid="portfolio-list"
          className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {visibleProducts.map((product) => {
            const isFeatured = Boolean(product.featured);
            return (
              <ScrollZoomReveal
                key={product.id}
                minScale={0.93}
                className={isFeatured ? 'lg:col-span-12' : 'lg:col-span-6'}
              >
                <article
                  className={`flex h-full flex-col justify-between rounded-2xl border p-7 transition-all duration-200 ${
                    isFeatured
                      ? 'border-[#138A7B]/35 bg-white shadow-xs hover:border-[#138A7B]/60 hover:shadow-md lg:grid lg:grid-cols-12 lg:items-center lg:gap-10'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
                  }`}
                >
                  <div className={isFeatured ? 'lg:col-span-8' : ''}>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                      <span className="font-semibold text-[#138A7B]">{product.statusLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.platform}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.category}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0B1422]">
                      {product.name}
                    </h3>

                    <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                      {product.summary}
                    </p>

                    {product.packageName && (
                      <p className="mt-4 font-mono text-xs text-slate-500 tabular-nums">
                        {product.packageName}
                        {product.license ? ` · ${product.license}` : ''}
                      </p>
                    )}
                  </div>

                  <div
                    className={`mt-6 flex flex-col justify-between gap-4 border-t border-slate-100 pt-5 ${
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
                            className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#138A7B] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0E6F63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138A7B]"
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
                            className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 py-2 text-xs font-medium text-[#0B1422] transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138A7B]"
                          >
                            <Github className="h-3.5 w-3.5 text-slate-700" aria-hidden="true" />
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
                        className="inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0B1422] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#138A7B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138A7B]"
                      >
                        <span>Ficha técnica</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        aria-label={`Solicitar suporte para ${product.name}`}
                        onClick={() => onRequestSupport(product)}
                        className="inline-flex min-h-10 shrink-0 items-center whitespace-nowrap text-xs font-medium text-slate-600 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-[#0B1422] hover:decoration-[#138A7B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#138A7B]"
                      >
                        Suporte
                      </button>
                    </div>
                  </div>
                </article>
              </ScrollZoomReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
