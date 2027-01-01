import { useRef, useState, type KeyboardEvent } from 'react';
import { COMPANY_INFO } from '../data/company';
import { computeLayerMotion } from '../utils/scrollZoom';
import { ScrollZoomStage } from './ScrollZoomStage';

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
    <ScrollZoomStage
      id="privacidade"
      heightClassName="min-h-[155svh]"
      glowPosition="72% 45%"
      className="border-t border-white/5 bg-gradient-to-b from-[#060E1B] via-[#091628] to-[#081322] text-white"
      innerClassName="px-6 pt-16 pb-10"
    >
      {({ progress, motion, isSticky }) => {
        const panelMotion = isSticky
          ? computeLayerMotion(progress, {
              stagger: 0.05,
              enterScale: 0.86,
              exitScale: 1.08,
            })
          : motion;

        return (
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
                  Legal &amp; LGPD
                </p>
                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Privacidade, termos e controle dos seus dados.
                </h2>
              </div>

              <div
                role="tablist"
                aria-label={`Documentos legais da ${COMPANY_INFO.brandName}`}
                onKeyDown={handleKeyDown}
                className="inline-flex flex-wrap gap-1 self-start rounded-xl border border-white/10 bg-white/[0.04] p-1 backdrop-blur-xs md:self-auto"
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
                      className={`min-h-10 shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF] ${
                        isActive
                          ? 'bg-[#138A7B] text-white shadow-[0_0_20px_rgba(19,138,123,0.45)]'
                          : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className="zoom-layer mt-7 rounded-[26px] border border-white/12 bg-[#0D1A2B]/85 p-7 shadow-[0_28px_80px_rgba(0,0,0,0.5)] backdrop-blur-md sm:p-9"
              style={{
                transform: `translate3d(0, ${panelMotion.translateY.toFixed(1)}px, 0) scale(${panelMotion.scale.toFixed(3)})`,
                opacity: panelMotion.opacity,
              }}
            >
              {activeTab === 'privacidade' && (
                <div
                  id="legal-panel-privacidade"
                  role="tabpanel"
                  aria-labelledby="legal-tab-privacidade"
                  tabIndex={0}
                  className="space-y-6 text-sm leading-relaxed text-slate-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2DD4BF]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <h3 className="font-display text-xl font-bold text-white">
                      Política de Privacidade
                    </h3>
                    <span className="font-mono text-xs text-[#5EEAD4]">
                      LGPD — Lei nº 13.709/2018
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                      <h4 className="font-semibold text-white">1. Coleta mínima</h4>
                      <p className="mt-1.5">
                        Coletamos apenas o estritamente necessário para funcionamento, suporte e
                        segurança. Não vendemos nem compartilhamos dados pessoais para fins
                        publicitários.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white">2. Proteção</h4>
                      <p className="mt-1.5">
                        Todas as conexões utilizam HTTPS/TLS e cabeçalhos restritivos de
                        segurança. Aplicativos offline processam os dados diretamente no aparelho.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white">3. Formulário deste site</h4>
                      <p className="mt-1.5">
                        Este portal não envia dados para servidores próprios: o formulário apenas
                        valida os campos localmente e abre seu WhatsApp ou cliente de e-mail.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white">4. Seus direitos</h4>
                      <p className="mt-1.5">
                        Solicite acesso, correção ou exclusão pelo e-mail{' '}
                        <a
                          href={`mailto:${COMPANY_INFO.email}`}
                          className="font-medium text-[#5EEAD4] underline decoration-white/25 underline-offset-4 hover:decoration-[#2DD4BF]"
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
                  className="space-y-6 text-sm leading-relaxed text-slate-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2DD4BF]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <h3 className="font-display text-xl font-bold text-white">
                      Termos de Uso
                    </h3>
                    <span className="font-mono text-xs text-[#5EEAD4]">
                      Titularidade e licenciamento
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                      <h4 className="font-semibold text-white">1. Propriedade</h4>
                      <p className="mt-1.5">
                        Marcas, interfaces e conteúdos publicados sob a{' '}
                        <strong className="text-white">{COMPANY_INFO.brandName}</strong> pertencem
                        à titular indicada na seção Institucional. O uso dos apps concede licença
                        pessoal e revogável.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white">2. Código aberto</h4>
                      <p className="mt-1.5">
                        Projetos públicos no GitHub (como o Cido, sob Apache License 2.0) seguem
                        sua licença e política próprias nos respectivos repositórios.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white">3. Atualizações</h4>
                      <p className="mt-1.5">
                        Os aplicativos podem receber melhorias técnicas, correções e ajustes de
                        compatibilidade com novas versões do Android e diretrizes das lojas.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white">4. Lei aplicável</h4>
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
                  className="space-y-6 text-sm leading-relaxed text-slate-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2DD4BF]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <h3 className="font-display text-xl font-bold text-white">
                      Exclusão de Conta e Dados
                    </h3>
                    <span className="font-mono text-xs text-[#5EEAD4]">
                      Prazo de até 15 dias corridos
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                      <h4 className="font-semibold text-white">Como solicitar</h4>
                      <p className="mt-1.5">
                        Envie um e-mail para{' '}
                        <a
                          href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                            `Solicitação de Exclusão de Conta e Dados — ${COMPANY_INFO.brandName}`,
                          )}`}
                          className="font-medium text-[#5EEAD4] underline decoration-white/25 underline-offset-4 hover:decoration-[#2DD4BF]"
                        >
                          {COMPANY_INFO.email}
                        </a>{' '}
                        ou mensagem no WhatsApp{' '}
                        <a
                          href={COMPANY_INFO.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[#5EEAD4] underline decoration-white/25 underline-offset-4 tabular-nums hover:decoration-[#2DD4BF]"
                        >
                          {COMPANY_INFO.phoneDisplay}
                        </a>
                        .
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white">O que informar</h4>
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
          </div>
        );
      }}
    </ScrollZoomStage>
  );
}
