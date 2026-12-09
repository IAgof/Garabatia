'use client';

import Link from 'next/link';
import { useId, useState, type FormEvent } from 'react';
import { submitSignup } from '@/lib/signup';

type Status = 'idle' | 'sending' | 'done';

export function SignupForm() {
  const id = useId();
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Campo trampa para bots: si viene relleno, se ignora en silencio.
    if (data.get('web')) return;

    if (!data.get('consentimiento')) {
      setError('Necesitamos tu permiso para escribirte.');
      return;
    }

    setError('');
    setStatus('sending');
    const result = await submitSignup(String(data.get('email') ?? ''));
    if (result.ok) {
      setStatus('done');
    } else {
      setError(result.error);
      setStatus('idle');
    }
  }

  if (status === 'done') {
    return (
      <p className="gracias" role="status">
        ¡Hecho! Te avisaremos cuando salga el primer fascículo.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div>
        <label htmlFor={`${id}-email`}>Tu correo</label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="nombre@correo.com"
        />
      </div>
      <div className="trampa" aria-hidden="true">
        <label>
          No rellenar
          <input type="text" name="web" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="consent" htmlFor={`${id}-ok`}>
        <input id={`${id}-ok`} name="consentimiento" type="checkbox" required />
        <span>
          Acepto recibir un correo cuando salga Las Crónicas de Garabatia y futuras novedades de Garabatos de
          Familia. Puedo darme de baja cuando quiera.
        </span>
      </label>
      {error ? (
        <p className="error" role="alert">
          {error}
        </p>
      ) : null}
      <button className="btn claro" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Enviando...' : 'Avisadme'}
      </button>
      <p className="nota-peq">
        Responsable: Iago, de Garabatos de Familia. Uso tu correo solo para estos avisos.{' '}
        <Link href="/privacidad/">Más información</Link>.
      </p>
    </form>
  );
}
