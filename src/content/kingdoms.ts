import type { KingdomSymbol } from '@/game/dice';

export type KingdomSlug = 'amarillo' | 'verde' | 'azul' | 'rojo';

export interface Creature {
  name: string;
  text: string;
  /** Nombre del archivo de su carta en public/cartas/ (sin extensión), si ya existe. */
  card?: string;
}

export interface Kingdom {
  slug: KingdomSlug;
  name: string;
  /** Color de marca del reino. */
  color: string;
  symbol: KingdomSymbol;
  sport: string;
  setting: string;
  /** Primera frase: se usa en la portada. */
  intro: string;
  /** Resto del texto del reino: solo en su página. */
  body: string;
  creatures: readonly Creature[];
}

/**
 * Fuente única de datos de los reinos. Añadir un reino o criatura aquí actualiza toda la web.
 * Textos: "Garabatia: textos de los 4 reinos y sus criaturas" (Notion), validados por Patricia (9-dic-2026).
 */
export const kingdoms: readonly Kingdom[] = [
  {
    slug: 'amarillo',
    name: 'Reino Amarillo',
    color: '#F2C21B',
    symbol: 'sol',
    sport: 'Fútbol de luz',
    setting: 'Dunas y templo del sol',
    intro: 'Aquí el sol no se pone nunca.',
    body: 'Entre dunas doradas se alza el templo del sol, y en su campo se juega el fútbol de luz: el balón es una bola de luz que se escapa y rebota, y hay que atraparla antes de que se apague. Gana quien mejor se coordina con su equipo.',
    creatures: [
      { name: 'Fénix', card: 'fenix', text: 'El ave de fuego que renace de sus cenizas. Si la bola se apaga, la vuelve a encender.' },
      { name: 'Centauros', card: 'centauro', text: 'Los más veloces del campo, siempre los primeros en llegar a la bola, pero les cuesta parar.' },
      { name: 'Genios', text: 'Salen de sus lámparas y, una vez por partido, hacen que la bola de luz brille más fuerte. Ojo con lo que pides.' },
      { name: 'Gárgola con guante de portero', text: 'De piedra, casi imposible de batir. Atrapa la bola de luz al vuelo y solo sonríe cuando la salva.' },
    ],
  },
  {
    slug: 'verde',
    name: 'Reino Verde',
    color: '#2F9E3F',
    symbol: 'hoja',
    sport: 'Carreras de orientación y de grifos',
    setting: 'El bosque',
    intro: 'Un bosque enorme, lleno de atajos y árboles que parecen todos iguales.',
    body: 'Aquí no gana el más rápido, sino quien mejor lee el camino. Se corre con mapa y brújula, y también sobre grifos.',
    creatures: [
      { name: 'Duendes', card: 'duende', text: 'Pequeños y traviesos. Conocen cada atajo y a veces cambian las señales de sitio.' },
      { name: 'Hadas', card: 'hada', text: 'Vuelan entre las hojas e iluminan el sendero a quien las trata bien.' },
      { name: 'Gnomos', text: 'Guardianes del bosque. Lentos, pero nunca se pierden.' },
      { name: 'Faunos con flauta', text: 'Sus melodías avisan de lo que hay tras la curva.' },
    ],
  },
  {
    slug: 'azul',
    name: 'Reino Azul',
    color: '#2468D8',
    symbol: 'ola',
    sport: 'Regatas y pruebas de agua',
    setting: 'La costa',
    intro: 'Una costa de mareas y bahías donde las regatas empiezan al amanecer.',
    body: 'Las pruebas de agua piden equilibrio, buen ojo con el viento y trabajo en equipo. Al caer la tarde, el mar se enciende con luces de colores.',
    creatures: [
      { name: 'Sirenas', card: 'sirena', text: 'Cantan para marcar el ritmo de las remadas. Cuidado, su canto despista.' },
      { name: 'Tritones', card: 'triton', text: 'Guardianes de las corrientes. Saben dónde está la corriente más rápida.' },
      { name: 'Hipocampos', text: 'Caballitos de mar gigantes que tiran de las barcas y adoran las carreras.' },
      { name: 'Medusas luminosas', text: 'Iluminan la costa al anochecer y marcan la meta de las pruebas nocturnas.' },
    ],
  },
  {
    slug: 'rojo',
    name: 'Reino Rojo',
    color: '#E0342B',
    symbol: 'llama',
    sport: 'Puntería y lanzamientos',
    setting: 'El volcán',
    intro: 'Un volcán con mucha fuerza y muy buen humor.',
    body: 'En sus laderas se practican la puntería y los lanzamientos: bolas de ceniza, aros de lava enfriada y dianas que humean. Se acierta a base de ensayar y de reírse de los fallos.',
    creatures: [
      { name: 'Orcos', card: 'orco', text: 'Enormes y fuertes, lanzan lejos pero no siempre hacia donde apuntan.' },
      { name: 'Goblins', card: 'goblin', text: 'Pequeños y rápidos, siempre tienen un plan, casi nunca bueno.' },
      { name: 'Wivernas', text: 'Dragoncitos que cambian las dianas de sitio en pleno vuelo. Cuando crees que has apuntado bien, ¡zas!, ya no está donde estaba.' },
      { name: 'Mandrágoras dormilonas', text: 'Roncan junto al volcán. Si las despiertas gritan, y puntúa el que no se asuste.' },
    ],
  },
];

export function getKingdom(slug: string): Kingdom | undefined {
  return kingdoms.find((k) => k.slug === slug);
}

/** Reino al que lleva una cara del dado (Sol, Hoja, Ola o Llama). Estrella y Pergamino no tienen reino. */
export function kingdomForFace(face: string): Kingdom | undefined {
  return kingdoms.find((k) => k.symbol === face);
}
