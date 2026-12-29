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
import { ScrollZoomReveal } from './ScrollZoomStage';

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
    <section id="contato" className="bg-[#F8FAFC] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollZoomReveal minScale={0.95} zoomOutOnExit={false}>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#138A7B]">Contato</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1422] sm:text-4xl">
                Fale direto com a Braga Tech.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Suporte aos aplicativos, solicitações de LGPD ou conversas sobre novos projetos.
              </p>

              <div className="mt-8 space-y-5 border-t border-slate-200 pt-7">
                <div>
                  <p className="text-xs font-medium text-slate-500">WhatsApp comercial</p>
                  <a
                    href={COMPANY_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex min-h-11 items-center gap-2 font-mono text-base font-medium text-[#0B1422] underline decoration-slate-300 underline-offset-4 tabular-nums transition-colors hover:decoration-[#138A7B]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#138A7B]" aria-hidden="true" />
                    <span>{COMPANY_INFO.phoneDisplay}</span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  </a>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-500">E-mail</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="inline-flex min-h-11 items-center gap-2 text-base font-medium text-[#0B1422] underline decoration-slate-300 underline-offset-4 transition-colors hover:decoration-[#138A7B]"
                    >
                      <Mail className="h-4 w-4 text-[#138A7B]" aria-hidden="true" />
                      <span>{COMPANY_INFO.email}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#0B1422] transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138A7B]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#138A7B]" aria-hidden="true" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-500">GitHub</p>
                  <a
                    href={COMPANY_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex min-h-11 items-center gap-2 font-mono text-sm font-medium text-[#0B1422] underline decoration-slate-300 underline-offset-4 transition-colors hover:decoration-[#138A7B]"
                  >
                    <Github className="h-4 w-4 text-[#138A7B]" aria-hidden="true" />
                    <span>{COMPANY_INFO.githubHandle}</span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs sm:p-8">
                {submittedValues ? (
                  <div data-testid="contact-confirmation" className="space-y-6">
                    <div>
                      <p className="text-xs font-semibold text-[#138A7B]">
                        Mensagem pronta
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-bold text-[#0B1422]">
                        Escolha por onde enviar.
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        Os dados foram validados localmente. Abra o WhatsApp ou seu aplicativo de
                        e-mail com a mensagem preenchida.
                      </p>
                    </div>

                    <dl className="divide-y divide-slate-200 border-t border-b border-slate-200 text-sm">
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-slate-500">Nome</dt>
                        <dd className="font-medium text-[#0B1422]">{submittedValues.name}</dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-slate-500">E-mail</dt>
                        <dd className="font-medium text-[#0B1422]">{submittedValues.email}</dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-slate-500">Assunto</dt>
                        <dd className="font-medium text-[#0B1422]">
                          {SUBJECT_LABELS[submittedValues.subject]}
                        </dd>
                      </div>
                    </dl>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={buildWhatsappHandoffUrl(submittedValues)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#138A7B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0E6F63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138A7B]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Enviar pelo WhatsApp</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>

                      <a
                        href={buildMailtoHandoffUrl(submittedValues)}
                        className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-[#0B1422] transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138A7B]"
                      >
                        <Mail className="h-4 w-4 text-[#138A7B]" aria-hidden="true" />
                        <span>Abrir no e-mail</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap px-3 text-sm font-medium text-slate-600 underline decoration-slate-300 underline-offset-4 hover:text-[#0B1422]"
                      >
                        Nova mensagem
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-medium text-[#0B1422]"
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
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B1422] placeholder:text-slate-400 focus:border-[#138A7B] focus:bg-white focus:outline-2 focus:outline-[#138A7B]/20"
                        />
                        {errors.name && (
                          <p
                            id="contact-name-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-red-700"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-[#0B1422]"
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
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B1422] placeholder:text-slate-400 focus:border-[#138A7B] focus:bg-white focus:outline-2 focus:outline-[#138A7B]/20"
                        />
                        {errors.email && (
                          <p
                            id="contact-email-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-red-700"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-sm font-medium text-[#0B1422]"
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
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B1422] focus:border-[#138A7B] focus:bg-white focus:outline-2 focus:outline-[#138A7B]/20"
                      >
                        {(Object.keys(SUBJECT_LABELS) as ContactSubject[]).map((key) => (
                          <option key={key} value={key}>
                            {SUBJECT_LABELS[key]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-[#0B1422]"
                      >
                        Mensagem
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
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
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B1422] placeholder:text-slate-400 focus:border-[#138A7B] focus:bg-white focus:outline-2 focus:outline-[#138A7B]/20"
                      />
                      {errors.message && (
                        <p
                          id="contact-message-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-red-700"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <p className="text-xs text-slate-500">
                        Nenhum dado é salvo neste site.
                      </p>
                      <button
                        type="submit"
                        className="inline-flex min-h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#0B1422] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#138A7B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#138A7B]"
                      >
                        Preparar envio
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </ScrollZoomReveal>
      </div>
    </section>
  );
}
