import { useState } from 'react';
import { COMPANY_INFO } from '../data/company';

type LegalTab = 'privacidade' | 'termos' | 'exclusao';

const LEGAL_TABS: { id: LegalTab; label: string }[] = [
  { id: 'privacidade', label: 'Política de Privacidade' },
  { id: 'termos', label: 'Termos de Uso' },
  { id: 'exclusao', label: 'Exclusão de Dados' },
];

export function LegalSection() {
  const [activeTab, setActiveTab] = useState<LegalTab>('privacidade');

  return (
    <section
      id="privacidade"
      className="border-b border-slate-200/80 bg-[#F8FAFC] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#138A7B]">
              Governança &amp; Conformidade Google Play
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1422] sm:text-4xl">
              Privacidade, termos legais e controle de dados.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Documentação aplicável ao site institucional e aos aplicativos publicados pela{' '}
              {COMPANY_INFO.brandName}, em conformidade com a LGPD (Lei nº 13.709/2018) e as
              políticas do Google Play Console.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Documentos legais da Braga Tech"
            className="inline-flex flex-wrap gap-1 self-start rounded-lg bg-slate-200/70 p-1 md:self-auto"
          >
            {LEGAL_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`legal-tab-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls={`legal-panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-10 shrink-0 whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138A7B] ${
                    isActive
                      ? 'bg-white text-[#0B1422] shadow-xs'
                      : 'text-slate-600 hover:text-[#0B1422]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-7 sm:p-10">
          {activeTab === 'privacidade' && (
            <div
              id="legal-panel-privacidade"
              role="tabpanel"
              aria-labelledby="legal-tab-privacidade"
              className="space-y-6 text-sm leading-relaxed text-slate-600"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                <h3 className="font-display text-xl font-bold text-[#0B1422]">
                  Política de Privacidade Institucional
                </h3>
                <span className="text-xs text-slate-500">
                  Aplicável ao site e aos aplicativos da {COMPANY_INFO.brandName}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <h4 className="font-semibold text-[#0B1422]">1. Controlador dos Dados</h4>
                  <p className="mt-2">
                    O tratamento de dados pessoais relacionados a este portal e aos aplicativos
                    publicados sob a marca <strong>{COMPANY_INFO.brandName}</strong> é de
                    responsabilidade de <strong>{COMPANY_INFO.legalName}</strong>, inscrita no
                    CNPJ sob o nº{' '}
                    <span className="font-mono tabular-nums">{COMPANY_INFO.cnpj}</span>.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#0B1422]">2. Coleta e Finalidade</h4>
                  <p className="mt-2">
                    Adotamos o princípio da minimização: coletamos apenas as informações
                    estritamente necessárias para o funcionamento de cada aplicativo, atendimento
                    ao usuário, segurança da conta e cumprimento de obrigações legais. Não
                    vendemos nem comercializamos dados pessoais de usuários.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#0B1422]">
                    3. Armazenamento e Segurança
                  </h4>
                  <p className="mt-2">
                    As comunicações trafegam por conexões criptografadas (HTTPS/TLS) e são
                    mantidas apenas pelo tempo necessário ao cumprimento da finalidade informada
                    ou de requisitos legais aplicáveis.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#0B1422]">
                    4. Direitos do Titular (LGPD)
                  </h4>
                  <p className="mt-2">
                    Nos termos da Lei nº 13.709/2018, você pode solicitar confirmação de
                    tratamento, acesso, correção, portabilidade ou exclusão de seus dados
                    enviando mensagem para{' '}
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
              className="space-y-6 text-sm leading-relaxed text-slate-600"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                <h3 className="font-display text-xl font-bold text-[#0B1422]">
                  Termos de Uso e Titularidade
                </h3>
                <span className="text-xs text-slate-500">
                  Legislação brasileira · Foro do domicílio do usuário
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <h4 className="font-semibold text-[#0B1422]">1. Titularidade e Licença</h4>
                  <p className="mt-2">
                    Todos os softwares, marcas, interfaces e conteúdos publicados sob o nome
                    fantasia <strong>{COMPANY_INFO.brandName}</strong> pertencem à empresa{' '}
                    <strong>{COMPANY_INFO.legalName}</strong> (CNPJ{' '}
                    <span className="font-mono tabular-nums">{COMPANY_INFO.cnpj}</span>). O uso
                    dos aplicativos concede licença pessoal, limitada e revogável conforme as
                    regras de cada plataforma de distribuição.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#0B1422]">
                    2. Aplicativos de Código Aberto
                  </h4>
                  <p className="mt-2">
                    Projetos disponibilizados publicamente no GitHub da{' '}
                    <strong>{COMPANY_INFO.brandName}</strong> (como o aplicativo Cido, sob
                    Apache License 2.0) possuem licenciamento específico e política própria
                    acessível em seus respectivos sites e repositórios.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#0B1422]">
                    3. Disponibilidade e Atualizações
                  </h4>
                  <p className="mt-2">
                    Os aplicativos podem receber atualizações corretivas, melhorias de
                    desempenho ou ajustes técnicos para manter conformidade com novas versões
                    do sistema operacional Android e diretrizes da Google Play Store.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#0B1422]">
                    4. Legislação Aplicável e Foro
                  </h4>
                  <p className="mt-2">
                    Estes termos são regidos exclusivamente pelas leis da República Federativa
                    do Brasil. Fica eleito o foro da comarca de domicílio do usuário ou
                    consumidor para dirimir eventuais controvérsias. Por privacidade cadastral
                    de MEI, o endereço físico não é publicado neste portal.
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
              className="space-y-6 text-sm leading-relaxed text-slate-600"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                <h3 className="font-display text-xl font-bold text-[#0B1422]">
                  Solicitação de Exclusão de Conta e Dados
                </h3>
                <span className="text-xs text-slate-500">
                  Canal exigido pela Segurança de Dados do Google Play
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <h4 className="font-semibold text-[#0B1422]">Como solicitar a remoção</h4>
                  <p className="mt-2">
                    Qualquer usuário de um aplicativo publicado pela{' '}
                    <strong>{COMPANY_INFO.brandName}</strong> pode solicitar a exclusão
                    permanente de sua conta e dos dados associados (quando houver armazenamento
                    em servidor) enviando um e-mail para{' '}
                    <a
                      href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                        'Solicitação de Exclusão de Conta e Dados — Braga Tech',
                      )}`}
                      className="font-medium text-[#0B1422] underline decoration-slate-300 underline-offset-4 hover:decoration-[#138A7B]"
                    >
                      {COMPANY_INFO.email}
                    </a>{' '}
                    ou mensagem via WhatsApp comercial{' '}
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
                  <h4 className="font-semibold text-[#0B1422]">
                    Informações e prazo de atendimento
                  </h4>
                  <p className="mt-2">
                    Informe o nome do aplicativo e o e-mail ou identificador utilizado no
                    cadastro. Após a validação básica de titularidade, os dados são removidos de
                    forma definitiva em até 15 dias corridos, ressalvadas apenas hipóteses de
                    guarda obrigatória previstas em lei brasileira.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
