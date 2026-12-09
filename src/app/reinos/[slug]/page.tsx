import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { CSSProperties } from 'react';
import { asset } from '@/lib/asset';
import { SignupSection } from '@/components/SignupSection';
import { SymbolIcon } from '@/components/SymbolIcon';
import { getKingdom, kingdoms } from '@/content/kingdoms';
import { DICE_EFFECT } from '@/game/dice';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return kingdoms.map((k) => ({ slug: k.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const kingdom = getKingdom(slug);
  if (!kingdom) return {};
  return { title: kingdom.name, description: `${kingdom.intro} ${kingdom.body}` };
}

export default async function KingdomPage({ params }: Props) {
  const { slug } = await params;
  const kingdom = getKingdom(slug);
  if (!kingdom) notFound();

  const others = kingdoms.filter((k) => k.slug !== kingdom.slug);
  const cards = kingdom.creatures.filter((c) => c.card);

  return (
    <>
      <section className="reino-hero" style={{ '--reino': kingdom.color } as CSSProperties}>
        <div className="wrap">
          <p className="migas">
            <Link href="/#reinos">Los cuatro reinos</Link>
          </p>
          <div className="reino-titulo">
            <SymbolIcon face={kingdom.symbol} size={64} />
            <h1>{kingdom.name}</h1>
          </div>
          <p className="lema">{kingdom.intro}</p>
          <p>{kingdom.body}</p>
          <p>
            <strong>Deporte:</strong> {kingdom.sport}. <strong>Lugar:</strong> {kingdom.setting}.{' '}
            <strong>Símbolo del dado:</strong> {DICE_EFFECT[kingdom.symbol].label}.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2>Criaturas del reino</h2>
          <ul className="criaturas">
            {kingdom.creatures.map((c) => (
              <li key={c.name}>
                <h3>{c.name}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ul>
          <p className="nota-peq" style={{ marginTop: 18 }}>
            El fascículo de este reino traerá su cuento, su manualidad, su juego y sus cromos.
          </p>
        </div>
      </section>

      {cards.length > 0 ? (
        <section className="fondo-blanco">
          <div className="wrap">
            <h2>Cartas del Torneo</h2>
            <p>Así serán las cartas de criatura de este reino en el fascículo 0. Son un borrador y pueden cambiar.</p>
            <ul className="cartas">
              {cards.map((c) => (
                <li key={c.name}>
                  <img
                    src={asset(`/cartas/${c.card}.jpg`)}
                    alt={`Carta de ${c.name}, ${kingdom.name}`}
                    width={600}
                    height={948}
                    loading="lazy"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <SignupSection />

      <section className="fondo-blanco" style={{ padding: '40px 0' }}>
        <div className="wrap">
          <h2>Otros reinos</h2>
          <ul className="chips">
            {others.map((k) => (
              <li key={k.slug}>
                <Link href={`/reinos/${k.slug}/`}>{k.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
