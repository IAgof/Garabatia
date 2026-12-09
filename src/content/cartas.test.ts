import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { kingdoms } from './kingdoms';

describe('cartas de criatura', () => {
  it('cada carta declarada existe en public/cartas', () => {
    for (const k of kingdoms) {
      for (const c of k.creatures) {
        if (c.card) expect(existsSync(join(process.cwd(), 'public', 'cartas', `${c.card}.jpg`))).toBe(true);
      }
    }
  });

  it('hay dos cartas por reino en el fascículo 0', () => {
    for (const k of kingdoms) expect(k.creatures.filter((c) => c.card)).toHaveLength(2);
  });
});
