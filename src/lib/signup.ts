import { site } from './site';

export type SignupResult = { ok: true; demo: boolean } | { ok: false; error: string };

const EMAIL_RE = /^\S+@\S+\.\S+$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim());
}

/** Cuerpo del formulario en el formato del formulario incrustado de MailerLite. */
export function buildSignupBody(email: string, field: string = site.signupField): URLSearchParams {
  const body = new URLSearchParams();
  body.set(field, email.trim());
  body.set('ml-submit', '1');
  body.set('anticsrf', 'true');
  return body;
}

/**
 * Envía el correo al formulario del servicio (MailerLite). Sin endpoint, no guarda nada (modo demo).
 * El servicio no permite leer su respuesta desde otra web (CORS), así que la confirmación real
 * llega por el correo de doble opt-in que recibe la persona.
 */
export async function submitSignup(email: string): Promise<SignupResult> {
  if (!isValidEmail(email)) return { ok: false, error: 'Escribe un correo válido.' };
  if (!site.signupEndpoint) return { ok: true, demo: true };

  try {
    await fetch(site.signupEndpoint, { method: 'POST', mode: 'no-cors', body: buildSignupBody(email) });
    return { ok: true, demo: false };
  } catch {
    return { ok: false, error: 'Parece que no hay conexión. Inténtalo de nuevo.' };
  }
}
