'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { kingdomForFace } from '@/content/kingdoms';
import { DICE_EFFECT, DICE_FACES, rollDie, type DiceFace } from '@/game/dice';
import { SymbolIcon } from './SymbolIcon';

const ROLL_MS = 800;
const TICK_MS = 90;

export function DiceDemo() {
  const [face, setFace] = useState<DiceFace | null>(null);
  const [shown, setShown] = useState<DiceFace>('sol');
  const [rolling, setRolling] = useState(false);
  const [rolls, setRolls] = useState(0);
  const timers = useRef<{ tick?: number; end?: number }>({});

  useEffect(() => {
    const t = timers.current;
    return () => {
      window.clearInterval(t.tick);
      window.clearTimeout(t.end);
    };
  }, []);

  function finish() {
    const result = rollDie();
    setShown(result);
    setFace(result);
    setRolls((n) => n + 1);
    setRolling(false);
  }

  function roll() {
    if (rolling) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      finish();
      return;
    }
    setRolling(true);
    setFace(null);
    timers.current.tick = window.setInterval(() => {
      setShown(DICE_FACES[Math.floor(Math.random() * DICE_FACES.length)] ?? 'sol');
    }, TICK_MS);
    timers.current.end = window.setTimeout(() => {
      window.clearInterval(timers.current.tick);
      finish();
    }, ROLL_MS);
  }

  const info = face ? DICE_EFFECT[face] : null;
  const kingdom = face ? kingdomForFace(face) : undefined;

  return (
    <div className="dado-demo">
      <div className={`dado-escena${rolling ? ' rodando' : ''}`} aria-hidden="true">
        <SymbolIcon face={shown} size={110} />
      </div>

      <div className="resultado" aria-live="polite">
        {face && info ? (
          <>
            <p className="cara">
              {info.label}
              {kingdom ? (
                <>
                  , <span style={{ '--reino': kingdom.color } as CSSProperties} className="reino-tag grande">{kingdom.name}</span>
                </>
              ) : null}
            </p>
            <p>{info.effect}</p>
            {kingdom ? (
              <p className="nota-peq">
                <Link href={`/reinos/${kingdom.slug}/`}>Conocer el {kingdom.name}</Link>
              </p>
            ) : null}
          </>
        ) : rolling ? null : (
          <p>Pulsa el botón para tirar el dado.</p>
        )}
      </div>

      <button className="btn" type="button" onClick={roll} disabled={rolling}>
        {rolling ? 'Rodando...' : face ? 'Tirar otra vez' : 'Tirar el dado'}
      </button>
      {rolls > 0 ? <p className="nota-peq">Tiradas: {rolls}</p> : null}
    </div>
  );
}
