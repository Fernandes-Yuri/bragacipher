import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Github, Mail, MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import {
  buildMailtoHandoffUrl,
  buildWhatsappHandoffUrl,
  hasValidationErrors,
  SUBJECT_LABELS,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
  type ContactSubject,
} from '../utils/contactValidation';
import { computeLayerMotion } from '../utils/scrollZoom';
import { ScrollZoomStage } from './ScrollZoomStage';

interface ContactSectionProps {
  prefilledTopic: { subject: ContactSubject; message: string } | null;
}

const INITIAL_FORM: ContactFormValues = {
  name: '',
  email: '',
  subject: 'suporte-app',
  message: '',
};

export function ContactSection({ prefilledTopic }: ContactSectionProps) {
  const [formValues, setFormValues] = useState<ContactFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedValues, setSubmittedValues] = useState<ContactFormValues | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!prefilledTopic) {
      return;
    }
    setSubmittedValues(null);
    setErrors({});
    setFormValues((prev) => ({
      ...prev,
      subject: prefilledTopic.subject,
      message: prefilledTopic.message,
    }));
  }, [prefilledTopic]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.email);
    } catch {
      // Fallback for restricted clipboard contexts
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(formValues);
    setErrors(validationErrors);

    if (hasValidationErrors(validationErrors)) {
      return;
    }

    setSubmittedValues({ ...formValues });
  };

  const handleReset = () => {
    setSubmittedValues(null);
    setFormValues(INITIAL_FORM);
    setErrors({});
  };

  return (
    <ScrollZoomStage
      id="contato"
      heightClassName="min-h-[152svh]"
      motionOptions={{ holdOnExit: true }}
      glowPosition="34% 52%"
      showGrid
      className="border-t border-white/5 bg-gradient-to-b from-[#081322] via-[#07111F] to-[#050911] text-white"
      innerClassName="px-6 pt-16 pb-10"
    >
      {({ progress, motion, isSticky }) => {
        const formMotion = isSticky
          ? computeLayerMotion(progress, {
              stagger: 0.06,
              holdOnExit: true,
              enterScale: 0.86,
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
                  Contato
                </p>
                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Fale direto com a {COMPANY_INFO.brandName}.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-300">
                  Suporte aos aplicativos, solicitações de LGPD ou conversas sobre novos projetos.
                </p>

                <div className="mt-7 space-y-4 border-t border-white/10 pt-6">
                  <div>
                    <p className="text-xs font-medium text-slate-400">WhatsApp comercial</p>
                    <a
                      href={COMPANY_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex min-h-10 items-center gap-2 font-mono text-base font-medium text-white underline decoration-white/25 underline-offset-4 tabular-nums transition-colors hover:text-[#5EEAD4] hover:decoration-[#2DD4BF]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#2DD4BF]" aria-hidden="true" />
                      <span>{COMPANY_INFO.phoneDisplay}</span>
                      <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    </a>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-slate-400">E-mail</p>
                    <div className="mt-1 flex flex-wrap items-center gap-3">
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="inline-flex min-h-10 items-center gap-2 text-base font-medium text-white underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#5EEAD4] hover:decoration-[#2DD4BF]"
                      >
                        <Mail className="h-4 w-4 text-[#2DD4BF]" aria-hidden="true" />
                        <span>{COMPANY_INFO.email}</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-white/30 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                      >
                        {copiedEmail ? (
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
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-slate-400">GitHub</p>
                    <a
                      href={COMPANY_INFO.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex min-h-10 items-center gap-2 font-mono text-sm font-medium text-white underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#5EEAD4] hover:decoration-[#2DD4BF]"
                    >
                      <Github className="h-4 w-4 text-[#2DD4BF]" aria-hidden="true" />
                      <span>{COMPANY_INFO.githubHandle}</span>
                      <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div
                className="zoom-layer lg:col-span-7"
                style={{
                  transform: `translate3d(0, ${formMotion.translateY.toFixed(1)}px, 0) scale(${formMotion.scale.toFixed(3)})`,
                  opacity: formMotion.opacity,
                }}
              >
                <div className="rounded-[26px] border border-white/12 bg-[#0D1A2B]/90 p-6 shadow-[0_32px_90px_rgba(0,0,0,0.55)] backdrop-blur-md sm:p-8">
                  {submittedValues ? (
                    <div data-testid="contact-confirmation" className="space-y-6">
                      <div>
                        <p className="text-xs font-semibold text-[#5EEAD4]">
                          Mensagem pronta
                        </p>
                        <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                          Escolha por onde enviar.
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-300">
                          Os dados foram validados localmente. Abra o WhatsApp ou seu aplicativo de
                          e-mail com a mensagem preenchida.
                        </p>
                      </div>

                      <dl className="divide-y divide-white/10 border-t border-b border-white/10 text-sm">
                        <div className="flex justify-between gap-4 py-3">
                          <dt className="text-slate-400">Nome</dt>
                          <dd className="font-medium text-white">{submittedValues.name}</dd>
                        </div>
                        <div className="flex justify-between gap-4 py-3">
                          <dt className="text-slate-400">E-mail</dt>
                          <dd className="font-medium text-white">{submittedValues.email}</dd>
                        </div>
                        <div className="flex justify-between gap-4 py-3">
                          <dt className="text-slate-400">Assunto</dt>
                          <dd className="font-medium text-white">
                            {SUBJECT_LABELS[submittedValues.subject]}
                          </dd>
                        </div>
                      </dl>

                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={buildWhatsappHandoffUrl(submittedValues)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#138A7B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0E6F63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Enviar pelo WhatsApp</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>

                        <a
                          href={buildMailtoHandoffUrl(submittedValues)}
                          className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-white/[0.05] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                        >
                          <Mail className="h-4 w-4 text-[#5EEAD4]" aria-hidden="true" />
                          <span>Abrir no e-mail</span>
                        </a>

                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap px-3 text-sm font-medium text-slate-300 underline decoration-white/25 underline-offset-4 hover:text-white"
                        >
                          Nova mensagem
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-4">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-sm font-medium text-slate-200"
                          >
                            Nome completo
                          </label>
                          <input
                            id="contact-name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            value={formValues.name}
                            onChange={(event) => {
                              setFormValues((prev) => ({ ...prev, name: event.target.value }));
                              if (errors.name) {
                                setErrors((prev) => ({ ...prev, name: undefined }));
                              }
                            }}
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? 'contact-name-error' : undefined}
                            placeholder="Seu nome"
                            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#07101D] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#2DD4BF] focus:bg-[#091526] focus:outline-2 focus:outline-[#2DD4BF]/25"
                          />
                          {errors.name && (
                            <p
                              id="contact-name-error"
                              role="alert"
                              className="mt-1.5 text-xs font-medium text-rose-300"
                            >
                              {errors.name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-sm font-medium text-slate-200"
                          >
                            E-mail para retorno
                          </label>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={formValues.email}
                            onChange={(event) => {
                              setFormValues((prev) => ({ ...prev, email: event.target.value }));
                              if (errors.email) {
                                setErrors((prev) => ({ ...prev, email: undefined }));
                              }
                            }}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'contact-email-error' : undefined}
                            placeholder="voce@exemplo.com"
                            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#07101D] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#2DD4BF] focus:bg-[#091526] focus:outline-2 focus:outline-[#2DD4BF]/25"
                          />
                          {errors.email && (
                            <p
                              id="contact-email-error"
                              role="alert"
                              className="mt-1.5 text-xs font-medium text-rose-300"
                            >
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="block text-sm font-medium text-slate-200"
                        >
                          Assunto
                        </label>
                        <select
                          id="contact-subject"
                          name="subject"
                          value={formValues.subject}
                          onChange={(event) =>
                            setFormValues((prev) => ({
                              ...prev,
                              subject: event.target.value as ContactSubject,
                            }))
                          }
                          className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#07101D] px-3.5 py-2.5 text-sm text-white focus:border-[#2DD4BF] focus:bg-[#091526] focus:outline-2 focus:outline-[#2DD4BF]/25"
                        >
                          {(Object.keys(SUBJECT_LABELS) as ContactSubject[]).map((key) => (
                            <option key={key} value={key} className="bg-[#0B1422] text-white">
                              {SUBJECT_LABELS[key]}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-sm font-medium text-slate-200"
                        >
                          Mensagem
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={3}
                          value={formValues.message}
                          onChange={(event) => {
                            setFormValues((prev) => ({ ...prev, message: event.target.value }));
                            if (errors.message) {
                              setErrors((prev) => ({ ...prev, message: undefined }));
                            }
                          }}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? 'contact-message-error' : undefined}
                          placeholder="Conte qual aplicativo você usa ou como posso ajudar."
                          className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#07101D] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#2DD4BF] focus:bg-[#091526] focus:outline-2 focus:outline-[#2DD4BF]/25"
                        />
                        {errors.message && (
                          <p
                            id="contact-message-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-rose-300"
                          >
                            {errors.message}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                        <p className="text-xs text-slate-400">
                          Nenhum dado é salvo neste site.
                        </p>
                        <button
                          type="submit"
                          className="inline-flex min-h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-[#138A7B] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(19,138,123,0.4)] transition-colors duration-150 hover:bg-[#0E6F63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                        >
                          Preparar envio
                        </button>
                      </div>
                    </form>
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
