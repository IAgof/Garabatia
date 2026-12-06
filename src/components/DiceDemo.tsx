'use client';

import { useState } from 'react';
import { DICE_EFFECT, rollDie, type DiceFace } from '@/game/dice';
import { SymbolIcon } from './SymbolIcon';

export function DiceDemo() {
  const [face, setFace] = useState<DiceFace | null>(null);
  const [rolls, setRolls] = useState(0);

  function roll() {
    setFace(rollDie());
    setRolls((n) => n + 1);
  }

  const info = face ? DICE_EFFECT[face] : null;

  return (
    <div className="dado-demo">
      <div className="resultado" aria-live="polite">
        {face && info ? (
          <>
            <SymbolIcon face={face} size={96} />
            <p className="cara">{info.label}</p>
            <p>{info.effect}</p>
          </>
        ) : (
          <p>Pulsa el botón para tirar el dado.</p>
        )}
      </div>
      <button className="btn" type="button" onClick={roll}>
        Tirar el dado
      </button>
      {rolls > 0 ? <p className="nota-peq">Tiradas: {rolls}</p> : null}
    </div>
  );
}
