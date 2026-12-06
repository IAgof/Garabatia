import { site } from './site';

export type SignupResult = { ok: true; demo: boolean } | { ok: false; error: string };

const EMAIL_RE = /^\S+@\S+\.\S+$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim());
}

/** Envía el correo al servicio configurado. Sin endpoint, no guarda nada (modo demo). */
export async function submitSignup(email: string): Promise<SignupResult> {
  if (!isValidEmail(email)) return { ok: false, error: 'Escribe un correo válido.' };
  if (!site.signupEndpoint) return { ok: true, demo: true };

  try {
    const res = await fetch(site.signupEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.trim(), consent: true, source: 'landing-garabatia' }),
    });
    if (!res.ok) return { ok: false, error: 'No hemos podido guardar tu correo. Inténtalo de nuevo.' };
    return { ok: true, demo: false };
  } catch {
    return { ok: false, error: 'Parece que no hay conexión. Inténtalo de nuevo.' };
  }
}
