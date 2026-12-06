import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { Kingdom } from '@/content/kingdoms';
import { SymbolIcon } from './SymbolIcon';

export function KingdomCard({ kingdom }: { kingdom: Kingdom }) {
  return (
    <article className="reino" style={{ '--reino': kingdom.color } as CSSProperties}>
      <div className="banda">
        <span className="sello">
          <SymbolIcon face={kingdom.symbol} size={40} />
        </span>
      </div>
      <div className="cuerpo">
        <h3>{kingdom.name}</h3>
        <p className="deporte">{kingdom.sport}</p>
        <p className="crit">
          {kingdom.setting}. {kingdom.creatures.join(', ')}.
        </p>
        <Link className="mas" href={`/reinos/${kingdom.slug}/`}>
          Conocer el reino
        </Link>
      </div>
    </article>
  );
}
