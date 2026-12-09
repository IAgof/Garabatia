import type { KingdomSymbol } from '@/game/dice';

export type KingdomSlug = 'amarillo' | 'verde' | 'azul' | 'rojo';

export interface Kingdom {
  slug: KingdomSlug;
  name: string;
  /** Color de marca del reino. */
  color: string;
  symbol: KingdomSymbol;
  sport: string;
  setting: string;
  creatures: string[];
  intro: string;
}

/** Fuente única de datos de los reinos. Añadir un reino o criatura aquí actualiza toda la web. */
export const kingdoms: readonly Kingdom[] = [
  {
    slug: 'amarillo',
    name: 'Reino Amarillo',
    color: '#F2C21B',
    symbol: 'sol',
    sport: 'Fútbol de luz',
    setting: 'Dunas y templo del sol',
    creatures: ['Fénix', 'Centauros', 'Genios', 'Gárgola con guante de portero'],
    intro: 'Donde el sol nunca se pone y el balón es una bola de luz que hay que atrapar.',
  },
  {
    slug: 'verde',
    name: 'Reino Verde',
    color: '#2F9E3F',
    symbol: 'hoja',
    sport: 'Carreras de orientación y de grifos',
    setting: 'El bosque',
    creatures: ['Duendes', 'Hadas', 'Gnomos', 'Faunos con flauta'],
    intro: 'Un bosque lleno de atajos donde gana quien mejor sabe leer el camino.',
  },
  {
    slug: 'azul',
    name: 'Reino Azul',
    color: '#2468D8',
    symbol: 'ola',
    sport: 'Regatas y pruebas de agua',
    setting: 'La costa',
    creatures: ['Sirenas', 'Tritones', 'Hipocampos', 'Medusas luminosas'],
    intro: 'Mareas, regatas y criaturas que brillan cuando cae la tarde.',
  },
  {
    slug: 'rojo',
    name: 'Reino Rojo',
    color: '#E0342B',
    symbol: 'llama',
    sport: 'Puntería y lanzamientos',
    setting: 'El volcán',
    creatures: ['Orcos', 'Goblins', 'Wivernas', 'Mandrágoras dormilonas'],
    intro: 'Un volcán con mucha fuerza, mucho lío y muy buen humor.',
  },
];

export function getKingdom(slug: string): Kingdom | undefined {
  return kingdoms.find((k) => k.slug === slug);
}

/** Reino al que lleva una cara del dado (Sol, Hoja, Ola o Llama). Estrella y Pergamino no tienen reino. */
export function kingdomForFace(face: string): Kingdom | undefined {
  return kingdoms.find((k) => k.symbol === face);
}
