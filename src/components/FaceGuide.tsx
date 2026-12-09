import type { CSSProperties } from 'react';
import { kingdomForFace } from '@/content/kingdoms';
import { DICE_EFFECT, DICE_FACES } from '@/game/dice';
import { SymbolIcon } from './SymbolIcon';

/** Las seis caras con su efecto, visibles antes de tirar. */
export function FaceGuide() {
  return (
    <ul className="caras" aria-label="Las seis caras del dado">
      {DICE_FACES.map((face) => {
        const kingdom = kingdomForFace(face);
        return (
          <li
            key={face}
            className="cara-card"
            style={kingdom ? ({ '--reino': kingdom.color } as CSSProperties) : undefined}
          >
            <SymbolIcon face={face} size={44} />
            <div>
              <h3>{DICE_EFFECT[face].label}</h3>
              {kingdom ? <p className="reino-tag">{kingdom.name}</p> : null}
              <p>{DICE_EFFECT[face].effect}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
