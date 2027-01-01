import { COMPANY_INFO } from '../data/company';

export type ContactSubject =
  | 'suporte-app'
  | 'privacidade-dados'
  | 'verificacao-institucional'
  | 'parceria-projeto';

export interface ContactFormValues {
  name: string;
  email: string;
  subject: ContactSubject;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const SUBJECT_LABELS: Record<ContactSubject, string> = {
  'suporte-app': 'Suporte de aplicativo',
  'privacidade-dados': 'Privacidade e exclusão de dados (LGPD)',
  'verificacao-institucional': 'Verificação institucional / Google Play',
  'parceria-projeto': 'Contato comercial ou desenvolvimento',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Informe seu nome completo (mínimo de 2 caracteres).';
  }

  if (!trimmedEmail) {
    errors.email = 'Informe um endereço de e-mail para retorno.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Informe um endereço de e-mail válido.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Descreva sua solicitação com pelo menos 10 caracteres.';
  }

  return errors;
}

export function hasValidationErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function buildWhatsappHandoffUrl(values: ContactFormValues): string {
  const subjectLabel = SUBJECT_LABELS[values.subject];
  const text = [
    `Olá, ${COMPANY_INFO.brandName}!`,
    `Assunto: ${subjectLabel}`,
    `Nome: ${values.name.trim()}`,
    `E-mail: ${values.email.trim()}`,
    `Mensagem: ${values.message.trim()}`,
  ].join('\n');

  return `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(text)}`;
}

export function buildMailtoHandoffUrl(values: ContactFormValues): string {
  const subjectLabel = SUBJECT_LABELS[values.subject];
  const subject = `[${COMPANY_INFO.brandName}] ${subjectLabel} — ${values.name.trim()}`;
  const body = [
    `Nome: ${values.name.trim()}`,
    `E-mail de retorno: ${values.email.trim()}`,
    `Assunto: ${subjectLabel}`,
    '',
    values.message.trim(),
  ].join('\n');

  return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
