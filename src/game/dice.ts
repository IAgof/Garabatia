/**
 * Motor del dado de símbolos. Lógica pura, sin React ni DOM:
 * se puede probar con tests y reutilizar en cualquier pantalla del juego.
 *
 * Reglas basadas en el borrador del fascículo 0 (pendiente de OK y de prueba en casa).
 */

export const DICE_FACES = ['sol', 'hoja', 'ola', 'llama', 'estrella', 'pergamino'] as const;
export type DiceFace = (typeof DICE_FACES)[number];

/** Símbolo de cada reino (las cuatro primeras caras del dado). */
export type KingdomSymbol = Extract<DiceFace, 'sol' | 'hoja' | 'ola' | 'llama'>;

export type Rng = () => number;

/** Generador pseudoaleatorio con semilla (mulberry32). Útil para tests y partidas reproducibles. */
export function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function rollDie(rng: Rng = Math.random): DiceFace {
  const index = Math.floor(rng() * DICE_FACES.length);
  return DICE_FACES[index] ?? 'sol';
}

/** Qué hace cada cara al mover (borrador). */
export const DICE_EFFECT: Record<DiceFace, { label: string; effect: string }> = {
  sol: { label: 'Sol', effect: 'Avanza hasta la siguiente casilla amarilla.' },
  hoja: { label: 'Hoja', effect: 'Avanza hasta la siguiente casilla verde.' },
  ola: { label: 'Ola', effect: 'Avanza hasta la siguiente casilla azul.' },
  llama: { label: 'Llama', effect: 'Avanza hasta la siguiente casilla roja.' },
  estrella: { label: 'Estrella', effect: 'Avanza hasta la siguiente casilla del color que elijas.' },
  pergamino: { label: 'Pergamino', effect: 'Avanza 1 casilla y roba una carta de Pergamino.' },
};

/** Reto del santuario: gana el Sello si sale el símbolo del reino o la Estrella. */
export function winsSeal(face: DiceFace, kingdomSymbol: KingdomSymbol): boolean {
  return face === kingdomSymbol || face === 'estrella';
}

/** Gran Tirada: con los 4 Sellos, Estrella o Pergamino abren el Estadio. */
export function winsGrandRoll(face: DiceFace): boolean {
  return face === 'estrella' || face === 'pergamino';
}
