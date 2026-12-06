import Link from 'next/link';
import { site } from '@/lib/site';
import { LogoImage } from './LogoImage';

export function Header() {
  return (
    <>
      <div className="tira" aria-hidden="true" />
      <header className="top">
        <div className="wrap">
          <Link className="marca" href="/">
            <LogoImage />
            <span className="nombre">{site.name}</span>
          </Link>
          <nav className="nav" aria-label="Principal">
            <Link href="/juego/">Prueba el dado</Link>
            <Link className="btn" href="/#avisame">
              Avísame
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
