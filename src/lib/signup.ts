import { site } from './site';

export type SignupResult = { ok: true; demo: boolean } | { ok: false; error: string };

const EMAIL_RE = /^\S+@\S+\.\S+$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim());
}

/** Cuerpo multipart con el mismo formato que el formulario incrustado de MailerLite. */
export function buildSignupBody(email: string, field: string = site.signupField): FormData {
  const body = new FormData();
  body.append(field, email.trim());
  body.append('ml-submit', '1');
  body.append('anticsrf', 'true');
  return body;
}

/** Reúne los textos de error que devuelve MailerLite (cualquier nivel de anidación). */
export function collectErrorText(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(collectErrorText);
  if (value && typeof value === 'object') return Object.values(value).flatMap(collectErrorText);
  return [];
}

/** Interpreta la respuesta JSON de MailerLite. Devuelve un mensaje de error o null si todo fue bien. */
export function parseSignupResponse(data: unknown): string | null {
  if (!data || typeof data !== 'object') return null;
  const d = data as { success?: unknown; errors?: unknown; message?: unknown };
  if (d.success !== false) return null;
  // El detalle del servicio (en inglés) solo se usa para decidir el mensaje; se ve en la consola del navegador.
  const detail = [...collectErrorText(d.errors), ...collectErrorText(d.message)].join(' / ');
  const base = /email/i.test(detail)
    ? 'Ese correo no parece válido o no se puede suscribir. Revísalo e inténtalo de nuevo.'
    : 'No hemos podido guardar tu correo. Inténtalo de nuevo en unos minutos.';
  return base;
}

/**
 * Envía el correo al formulario del servicio (MailerLite). Sin endpoint, no guarda nada (modo demo).
 * Primero intenta una petición normal para leer la respuesta y avisar de errores reales.
 * Si el navegador bloquea la lectura (CORS), reenvía sin leer la respuesta: en ese caso la confirmación
 * real llega por el correo de doble opt-in.
 */
export async function submitSignup(email: string): Promise<SignupResult> {
  if (!isValidEmail(email)) return { ok: false, error: 'Escribe un correo válido.' };
  if (!site.signupEndpoint) return { ok: true, demo: true };

  try {
    const res = await fetch(site.signupEndpoint, { method: 'POST', body: buildSignupBody(email) });
    const data: unknown = await res.json().catch(() => null);
    const error = parseSignupResponse(data);
    if (error) {
      console.warn('MailerLite respondió con un error:', data);
      return { ok: false, error };
    }
    if (!res.ok && data === null) return { ok: false, error: 'No hemos podido guardar tu correo. Inténtalo de nuevo.' };
    return { ok: true, demo: false };
  } catch {
    try {
      await fetch(site.signupEndpoint, { method: 'POST', mode: 'no-cors', body: buildSignupBody(email) });
      return { ok: true, demo: false };
    } catch {
      return { ok: false, error: 'Parece que no hay conexión. Inténtalo de nuevo.' };
    }
  }
}
