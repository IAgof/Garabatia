import { describe, expect, it } from 'vitest';
import { DICE_FACES } from '@/game/dice';
import { kingdomForFace, kingdoms } from './kingdoms';

describe('reinos y dado', () => {
  it('cada cara de reino lleva a un reino distinto', () => {
    const slugs = ['sol', 'hoja', 'ola', 'llama'].map((f) => kingdomForFace(f)?.slug);
    expect(slugs).toEqual(['amarillo', 'verde', 'azul', 'rojo']);
  });

  it('Estrella y Pergamino no pertenecen a ningún reino', () => {
    expect(kingdomForFace('estrella')).toBeUndefined();
    expect(kingdomForFace('pergamino')).toBeUndefined();
  });

  it('todos los símbolos de reino existen como cara del dado', () => {
    for (const k of kingdoms) expect(DICE_FACES).toContain(k.symbol);
  });

  it('cada reino tiene cuatro criaturas con nombre y texto', () => {
    for (const k of kingdoms) {
      expect(k.creatures).toHaveLength(4);
      for (const c of k.creatures) {
        expect(c.name.length).toBeGreaterThan(0);
        expect(c.text.length).toBeGreaterThan(0);
      }
    }
  });
});
