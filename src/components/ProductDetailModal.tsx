import { useEffect, useRef } from 'react';
import { ArrowUpRight, Github, Globe, Mail, MessageCircle, X } from 'lucide-react';
import { COMPANY_INFO, type SoftwareProduct } from '../data/company';

interface ProductDetailModalProps {
  product: SoftwareProduct | null;
  onClose: () => void;
  onRequestSupport: (product: SoftwareProduct) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onRequestSupport,
}: ProductDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!product) {
      return;
    }

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1422]/60 p-4 backdrop-blur-xs"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <p className="text-xs font-medium text-[#138A7B]">
              {product.platform} · {product.category} · {product.statusLabel}
            </p>
            <h3
              id="product-modal-title"
              className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0B1422]"
            >
              {product.name}
            </h3>
            {product.packageName && (
              <p className="mt-1 font-mono text-xs text-slate-500 tabular-nums">
                {product.packageName}
                {product.license ? ` · ${product.license}` : ''}
              </p>
            )}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={`Fechar detalhes de ${product.name}`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#0B1422] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138A7B]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <h4 className="text-sm font-semibold text-[#0B1422]">Sobre o software</h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{product.description}</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#0B1422]">Arquitetura e entregas</h4>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-600">
              {product.highlights.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span aria-hidden="true" className="text-[#138A7B]">
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-5 border-t border-slate-200 pt-5 sm:grid-cols-2">
            <div>
              <h4 className="text-sm font-semibold text-[#0B1422]">Privacidade</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {product.privacySummary}
              </p>
              {product.privacyUrl && (
                <a
                  href={product.privacyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#138A7B] underline underline-offset-4 hover:text-[#0E6F63]"
                >
                  <span>Ler política específica do aplicativo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#0B1422]">Exclusão de dados</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {product.deletionGuidance}
              </p>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-5 text-xs text-slate-500">
            Desenvolvido por{' '}
            <span className="font-medium text-[#0B1422]">{COMPANY_INFO.brandName}</span> (
            {COMPANY_INFO.legalName} —{' '}
            <span className="font-mono tabular-nums">CNPJ {COMPANY_INFO.cnpj}</span>).
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5">
          {product.websiteUrl && (
            <a
              href={product.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#138A7B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0E6F63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138A7B]"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
              <span>{product.websiteLabel ?? 'Site oficial'}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}

          {product.repoUrl && (
            <a
              href={product.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-[#0B1422] transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138A7B]"
            >
              <Github className="h-4 w-4 text-slate-700" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            onClick={() => {
              onRequestSupport(product);
              onClose();
            }}
            className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138A7B] ${
              product.websiteUrl
                ? 'border border-slate-200 bg-[#F8FAFC] text-[#0B1422] hover:bg-slate-100'
                : 'bg-[#138A7B] font-semibold text-white hover:bg-[#0E6F63]'
            }`}
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{product.storeActionLabel}</span>
          </button>

          <a
            href={`${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(
              `Olá, Braga Tech! Gostaria de informações sobre ${product.name}.`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#0B1422] transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138A7B]"
          >
            <MessageCircle className="h-4 w-4 text-[#138A7B]" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
