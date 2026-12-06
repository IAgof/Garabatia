import { describe, expect, it } from 'vitest';
import { DICE_FACES, mulberry32, rollDie, winsGrandRoll, winsSeal } from './dice';

describe('dado de símbolos', () => {
  it('es reproducible con semilla', () => {
    const a = mulberry32(42);
    const b = mulberry32(42);
    expect(Array.from({ length: 10 }, () => rollDie(a))).toEqual(Array.from({ length: 10 }, () => rollDie(b)));
  });

  it('solo devuelve caras válidas y las reparte de forma pareja', () => {
    const rng = mulberry32(7);
    const counts = new Map<string, number>();
    const n = 6000;
    for (let i = 0; i < n; i++) {
      const face = rollDie(rng);
      expect(DICE_FACES).toContain(face);
      counts.set(face, (counts.get(face) ?? 0) + 1);
    }
    for (const face of DICE_FACES) {
      const share = (counts.get(face) ?? 0) / n;
      expect(share).toBeGreaterThan(1 / 6 - 0.03);
      expect(share).toBeLessThan(1 / 6 + 0.03);
    }
  });

  it('el reto del santuario se gana con el símbolo del reino o la Estrella', () => {
    expect(winsSeal('sol', 'sol')).toBe(true);
    expect(winsSeal('estrella', 'ola')).toBe(true);
    expect(winsSeal('hoja', 'llama')).toBe(false);
    expect(winsSeal('pergamino', 'sol')).toBe(false);
  });

  it('la Gran Tirada se gana con Estrella o Pergamino', () => {
    expect(winsGrandRoll('estrella')).toBe(true);
    expect(winsGrandRoll('pergamino')).toBe(true);
    expect(winsGrandRoll('sol')).toBe(false);
  });
});
