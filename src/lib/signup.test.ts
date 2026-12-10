import { describe, expect, it } from 'vitest';
import { buildSignupBody, isValidEmail, parseSignupResponse } from './signup';

describe('formulario de avisos', () => {
  it('valida correos', () => {
    expect(isValidEmail('familia@correo.com')).toBe(true);
    expect(isValidEmail(' familia@correo.com ')).toBe(true);
    expect(isValidEmail('sin-arroba')).toBe(false);
    expect(isValidEmail('')).toBe(false);
  });

  it('construye el cuerpo con el formato de MailerLite', () => {
    const body = buildSignupBody(' familia@correo.com ', 'fields[email]');
    expect(body.get('fields[email]')).toBe('familia@correo.com');
    expect(body.get('ml-submit')).toBe('1');
    expect(body.get('anticsrf')).toBe('true');
  });

  it('interpreta las respuestas de MailerLite', () => {
    expect(parseSignupResponse({ success: true })).toBeNull();
    expect(parseSignupResponse(null)).toBeNull();
    expect(parseSignupResponse({ success: false, errors: { fields: { email: ['invalid'] } } })).toMatch(/correo/);
    expect(parseSignupResponse({ success: false })).toMatch(/guardar/);
    expect(parseSignupResponse({ success: false, errors: { form: ['Form not active'] } })).toMatch(/Form not active/);
  });
});
