import Link from 'next/link';
import { site } from '@/lib/site';

export function Footer() {
  return (
    <>
      <footer>
        <div className="wrap">
          <p>
            <strong>{site.name}</strong>. {site.tagline}.
          </p>
          <p>
            <a href={site.shopUrl}>Tienda en Payhip</a> · <Link href="/privacidad/">Privacidad</Link>
          </p>
          <p>
            Todos los reinos, criaturas y personajes son inventados. Ilustraciones y textos hechos con ayuda de IA.
            Contenido con licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es">CC BY 4.0</a>.
          </p>
        </div>
      </footer>
      <div className="tira" aria-hidden="true" />
    </>
  );
}
