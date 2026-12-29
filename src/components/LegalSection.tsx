import { useRef, useState, type KeyboardEvent } from 'react';
import { COMPANY_INFO } from '../data/company';
import { ScrollZoomReveal } from './ScrollZoomStage';

type LegalTab = 'privacidade' | 'termos' | 'exclusao';

const LEGAL_TABS: { id: LegalTab; label: string }[] = [
  { id: 'privacidade', label: 'Privacidade' },
  { id: 'termos', label: 'Termos de Uso' },
  { id: 'exclusao', label: 'Exclusão de Dados' },
];

export function LegalSection() {
  const [activeTab, setActiveTab] = useState<LegalTab>('privacidade');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = LEGAL_TABS.findIndex((t) => t.id === activeTab);
    let nextIndex = -1;

    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % LEGAL_TABS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + LEGAL_TABS.length) % LEGAL_TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = LEGAL_TABS.length - 1;
    }

    if (nextIndex !== -1) {
      event.preventDefault();
      setActiveTab(LEGAL_TABS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="privacidade"
      className="border-b border-slate-200/80 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <ScrollZoomReveal minScale={0.95} zoomOutOnExit={false}>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#138A7B]">Legal &amp; LGPD</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1422] sm:text-4xl">
                Privacidade, termos e controle dos seus dados.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Documentos legais da Braga Tech"
              onKeyDown={handleKeyDown}
              className="inline-flex flex-wrap gap-1 self-start rounded-xl bg-slate-100 p-1 md:self-auto"
            >
              {LEGAL_TABS.map((tab, index) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`legal-tab-${tab.id}`}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    aria-controls={`legal-panel-${tab.id}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-10 shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138A7B] ${
                      isActive
                        ? 'bg-[#0B1422] text-white shadow-xs'
                        : 'text-slate-600 hover:text-[#0B1422]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 sm:p-10">
            {activeTab === 'privacidade' && (
              <div
                id="legal-panel-privacidade"
                role="tabpanel"
                aria-labelledby="legal-tab-privacidade"
                tabIndex={0}
                className="space-y-6 text-sm leading-relaxed text-slate-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#138A7B]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                  <h3 className="font-display text-xl font-bold text-[#0B1422]">
                    Política de Privacidade
                  </h3>
                  <span className="text-xs text-slate-500">LGPD — Lei nº 13.709/2018</span>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <h4 className="font-semibold text-[#0B1422]">1. Coleta mínima</h4>
                    <p className="mt-1.5">
                      Coletamos apenas o estritamente necessário para funcionamento, suporte e
                      segurança. Não vendemos nem compartilhamos dados pessoais para fins
                      publicitários.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#0B1422]">2. Proteção</h4>
                    <p className="mt-1.5">
                      Todas as conexões utilizam HTTPS/TLS e cabeçalhos restritivos de
                      segurança. Aplicativos offline processam os dados diretamente no aparelho.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#0B1422]">3. Formulário deste site</h4>
                    <p className="mt-1.5">
                      Este portal não envia dados para servidores próprios: o formulário apenas
                      valida os campos localmente e abre seu WhatsApp ou cliente de e-mail.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#0B1422]">4. Seus direitos</h4>
                    <p className="mt-1.5">
                      Solicite acesso, correção ou exclusão pelo e-mail{' '}
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="font-medium text-[#0B1422] underline decoration-slate-300 underline-offset-4 hover:decoration-[#138A7B]"
                      >
                        {COMPANY_INFO.email}
                      </a>
                      .
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'termos' && (
              <div
                id="legal-panel-termos"
                role="tabpanel"
                aria-labelledby="legal-tab-termos"
                tabIndex={0}
                className="space-y-6 text-sm leading-relaxed text-slate-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#138A7B]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                  <h3 className="font-display text-xl font-bold text-[#0B1422]">
                    Termos de Uso
                  </h3>
                  <span className="text-xs text-slate-500">Titularidade e licenciamento</span>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <h4 className="font-semibold text-[#0B1422]">1. Propriedade</h4>
                    <p className="mt-1.5">
                      Marcas, interfaces e conteúdos publicados sob a{' '}
                      <strong>{COMPANY_INFO.brandName}</strong> pertencem à titular indicada na
                      seção Institucional. O uso dos apps concede licença pessoal e revogável.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#0B1422]">2. Código aberto</h4>
                    <p className="mt-1.5">
                      Projetos públicos no GitHub (como o Cido, sob Apache License 2.0) seguem
                      sua licença e política próprias nos respectivos repositórios.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#0B1422]">3. Atualizações</h4>
                    <p className="mt-1.5">
                      Os aplicativos podem receber melhorias técnicas, correções e ajustes de
                      compatibilidade com novas versões do Android e diretrizes das lojas.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#0B1422]">4. Lei aplicável</h4>
                    <p className="mt-1.5">
                      Estes termos seguem a legislação brasileira, com foro no domicílio do
                      usuário ou consumidor.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'exclusao' && (
              <div
                id="legal-panel-exclusao"
                role="tabpanel"
                aria-labelledby="legal-tab-exclusao"
                tabIndex={0}
                className="space-y-6 text-sm leading-relaxed text-slate-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#138A7B]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                  <h3 className="font-display text-xl font-bold text-[#0B1422]">
                    Exclusão de Conta e Dados
                  </h3>
                  <span className="text-xs text-slate-500">Prazo de até 15 dias corridos</span>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <h4 className="font-semibold text-[#0B1422]">Como solicitar</h4>
                    <p className="mt-1.5">
                      Envie um e-mail para{' '}
                      <a
                        href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                          'Solicitação de Exclusão de Conta e Dados — Braga Tech',
                        )}`}
                        className="font-medium text-[#0B1422] underline decoration-slate-300 underline-offset-4 hover:decoration-[#138A7B]"
                      >
                        {COMPANY_INFO.email}
                      </a>{' '}
                      ou mensagem no WhatsApp{' '}
                      <a
                        href={COMPANY_INFO.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[#0B1422] underline decoration-slate-300 underline-offset-4 tabular-nums hover:decoration-[#138A7B]"
                      >
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                      .
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#0B1422]">O que informar</h4>
                    <p className="mt-1.5">
                      Informe o nome do aplicativo e o identificador usado no cadastro. Após
                      validação básica de titularidade, os dados remotos são removidos de forma
                      definitiva, salvo obrigação legal de guarda.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollZoomReveal>
      </div>
    </section>
  );
}
