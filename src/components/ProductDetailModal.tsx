import { useEffect, useRef } from 'react';
import { ArrowUpRight, Github, Globe, Mail, MessageCircle, X } from 'lucide-react';
import { COMPANY_INFO, type SoftwareProduct } from '../data/company';

interface ProductDetailModalProps {
  product: SoftwareProduct | null;
  onClose: () => void;
  onRequestSupport: (product: SoftwareProduct) => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ProductDetailModal({
  product,
  onClose,
  onRequestSupport,
}: ProductDetailModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!product) {
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) {
        return;
      }

      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      );
      if (focusables.length === 0) {
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [product, onClose]);

  if (!product) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050911]/80 p-4 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[26px] border border-white/15 bg-[#0B1626] p-6 text-slate-100 shadow-[0_32px_96px_rgba(0,0,0,0.75)] sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="text-xs font-semibold text-[#5EEAD4]">
              {product.platform} · {product.statusLabel}
            </p>
            <h3
              id="product-modal-title"
              className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white"
            >
              {product.name}
            </h3>
            {product.packageName && (
              <p className="mt-1 font-mono text-xs text-slate-400 tabular-nums">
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
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <h4 className="text-sm font-semibold text-white">Visão geral</h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{product.description}</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Destaques técnicos</h4>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-300">
              {product.highlights.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span aria-hidden="true" className="text-[#2DD4BF]">
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-5 border-t border-white/10 pt-5 sm:grid-cols-2">
            <div>
              <h4 className="text-sm font-semibold text-white">Privacidade</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                {product.privacySummary}
              </p>
              {product.privacyUrl && (
                <a
                  href={product.privacyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#5EEAD4] underline underline-offset-4 hover:text-[#2DD4BF]"
                >
                  <span>Política específica do app</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Exclusão de dados</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                {product.deletionGuidance}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
          {product.websiteUrl && (
            <a
              href={product.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#138A7B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0E6F63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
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
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
            >
              <Github className="h-4 w-4 text-slate-300" aria-hidden="true" />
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
            className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF] ${
              product.websiteUrl
                ? 'border border-white/15 bg-white/[0.05] text-white hover:bg-white/10'
                : 'bg-[#138A7B] font-semibold text-white hover:bg-[#0E6F63]'
            }`}
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{product.storeActionLabel}</span>
          </button>

          <a
            href={`${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(
              `Olá, ${COMPANY_INFO.brandName}! Gostaria de informações sobre ${product.name}.`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
          >
            <MessageCircle className="h-4 w-4 text-[#2DD4BF]" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
