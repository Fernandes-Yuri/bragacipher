import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHandoffUrl,
  buildWhatsappHandoffUrl,
  hasValidationErrors,
  validateContactForm,
  type ContactFormValues,
} from './contactValidation';

test('validateContactForm rejects empty and invalid fields', () => {
  const errors = validateContactForm({
    name: 'A',
    email: 'invalido',
    subject: 'suporte-app',
    message: 'curta',
  });

  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.message);
});

test('validateContactForm accepts valid input', () => {
  const validInput: ContactFormValues = {
    name: 'Marina Silva',
    email: 'marina@exemplo.com.br',
    subject: 'privacidade-dados',
    message: 'Gostaria de confirmar o canal oficial de suporte do aplicativo Cido.',
  };

  const errors = validateContactForm(validInput);
  assert.equal(hasValidationErrors(errors), false);
  assert.deepEqual(errors, {});
});

test('handoff URL builders encode subject and official contact channels', () => {
  const validInput: ContactFormValues = {
    name: 'Carlos Mendes',
    email: 'carlos@empresa.com',
    subject: 'verificacao-institucional',
    message: 'Preciso confirmar os dados da conta Braga Cipher.',
  };

  const waUrl = buildWhatsappHandoffUrl(validInput);
  const mailUrl = buildMailtoHandoffUrl(validInput);

  assert.ok(waUrl.startsWith('https://wa.me/5511967808252?text='));
  assert.ok(waUrl.includes(encodeURIComponent('Braga Cipher')));
  assert.ok(waUrl.includes(encodeURIComponent('Carlos Mendes')));

  assert.ok(mailUrl.startsWith('mailto:workfjsyuri@gmail.com?subject='));
  assert.ok(mailUrl.includes(encodeURIComponent('[Braga Cipher]')));
  assert.ok(mailUrl.includes(encodeURIComponent('Verificação institucional / Google Play')));
});
