import { useState } from 'react';
import { ArrowUpRight, Github, Globe } from 'lucide-react';
import { PORTFOLIO_PRODUCTS, type SoftwareProduct } from '../data/company';
import {
  countProductsByFilter,
  filterPortfolioProducts,
  type PortfolioFilter,
} from '../utils/portfolio';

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
    <section id="portfolio" className="border-b border-slate-200/80 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#138A7B]">Portfólio de Software</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1422] sm:text-4xl">
              Aplicativos e plataformas desenvolvidos pela Braga Tech.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Acesso direto aos nossos projetos ativos e em desenvolvimento, com links para
              sites oficiais, repositórios no GitHub, ficha técnica e suporte.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar portfólio por estágio"
            className="inline-flex flex-wrap gap-1 self-start rounded-lg bg-slate-100 p-1 md:self-auto"
          >
            {filterButtons.map((btn) => {
              const isSelected = activeFilter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(btn.id)}
                  className={`min-h-10 shrink-0 whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138A7B] ${
                    isSelected
                      ? 'bg-white text-[#0B1422] shadow-xs'
                      : 'text-slate-600 hover:text-[#0B1422]'
                  }`}
                >
                  {btn.label}{' '}
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                    ({btn.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="portfolio-list"
          className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {visibleProducts.map((product) => {
            const isFeatured = Boolean(product.featured);
            return (
              <article
                key={product.id}
                className={`flex flex-col justify-between rounded-2xl border p-7 transition-colors duration-150 ${
                  isFeatured
                    ? 'border-[#138A7B]/35 bg-[#F8FAFC] hover:border-[#138A7B]/60 lg:col-span-12 lg:grid lg:grid-cols-12 lg:gap-10'
                    : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-300 lg:col-span-6'
                }`}
              >
                <div className={isFeatured ? 'lg:col-span-8' : ''}>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                    <span className="font-medium text-[#138A7B]">{product.statusLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.platform}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.category}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0B1422]">
                    {product.name}
                  </h3>

                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                    {product.summary}
                  </p>

                  {isFeatured && (
                    <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm text-slate-600 sm:grid-cols-2">
                      {product.highlights.slice(0, 2).map((item) => (
                        <li key={item} className="flex gap-2">
                          <span aria-hidden="true" className="text-[#138A7B]">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {product.packageName && (
                    <p className="mt-5 font-mono text-xs text-slate-500 tabular-nums">
                      Pacote Android: {product.packageName}
                      {product.license ? ` · ${product.license}` : ''}
                    </p>
                  )}
                </div>

                <div
                  className={`mt-6 flex flex-col justify-between gap-5 border-t border-slate-200 pt-5 ${
                    isFeatured
                      ? 'lg:col-span-4 lg:mt-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8'
                      : ''
                  }`}
                >
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-medium text-slate-500">Acesso &amp; Distribuição</p>
                      <p className="mt-1 text-sm font-medium text-[#0B1422]">
                        {product.distributionChannel}
                      </p>
                    </div>

                    {(product.websiteUrl || product.repoUrl) && (
                      <div className="flex flex-col gap-2 pt-1">
                        {product.websiteUrl && (
                          <a
                            href={product.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#138A7B] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0E6F63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138A7B]"
                          >
                            <Globe className="h-4 w-4" aria-hidden="true" />
                            <span>{product.websiteLabel ?? 'Acessar site oficial'}</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        )}

                        {product.repoUrl && (
                          <a
                            href={product.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-[#0B1422] transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138A7B]"
                          >
                            <Github className="h-4 w-4 text-slate-700" aria-hidden="true" />
                            <span>{product.repoLabel ?? 'Ver no GitHub'}</span>
                            <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      aria-label={`Ver detalhes de ${product.name}`}
                      onClick={() => onSelectProduct(product)}
                      className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138A7B] ${
                        isFeatured
                          ? 'border border-slate-300 bg-white text-[#0B1422] hover:bg-slate-100'
                          : 'bg-[#0B1422] text-white hover:bg-[#138A7B]'
                      }`}
                    >
                      <span>Ficha técnica</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      aria-label={`Solicitar suporte para ${product.name}`}
                      onClick={() => onRequestSupport(product)}
                      className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap text-sm font-medium text-slate-600 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-[#0B1422] hover:decoration-[#138A7B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#138A7B]"
                    >
                      Suporte
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
