export const fasciculoParts = [
  { title: 'Un cuento corto', text: 'La historia del reino en una página, para leer antes de jugar.' },
  { title: 'Una manualidad', text: 'En 3 o 4 pasos: recortar, plegar y montar.' },
  { title: 'Un juego de mesa', text: 'Con reglas sencillas para los más pequeños y avanzadas para los mayores.' },
  { title: 'Cromos recortables', text: 'Para coleccionar las criaturas y completar el álbum del Torneo.' },
  { title: 'Un reto final', text: 'Una prueba para resolver entre todos.' },
] as const;

export const torneoSteps = [
  { title: 'Tira el dado', text: 'Un dado de símbolos que se monta con una plantilla. Cada símbolo te lleva a un color del camino.' },
  { title: 'Reúne los Sellos', text: 'Visita los santuarios de los cuatro reinos y supera el reto de cada uno con ayuda de tus criaturas.' },
  { title: 'Entra en el Estadio', text: 'Con los cuatro Sellos, haz la Gran Tirada y gana el Torneo.' },
] as const;

/** Origen del Torneo. Texto aprobado por Iago el 13-dic-2026 (Notion, Las Crónicas de Garabatia). */
export const originStory = [
  'Mucho antes, los antepasados de los cuatro reinos eran amigos y se reunían en el Reino de las Sombras, donde vivían los humanos. Con el tiempo, allí empezaron las disputas, que crecieron hasta convertirse en guerras. Hasta que los reyes de entonces miraron lo que aquellas guerras les habían costado a las familias de sus gentes y decidieron que ya era suficiente.',
  'Cerraron el círculo donde todo había empezado: firmaron una tregua en el Reino de las Sombras. La firmaron Luz, la fénix, por el reino Amarillo; Lucas, el goblin, por el reino Rojo; Shiri, la sirena, por el reino Azul; y Flores, el duende, por el reino Verde. A partir de entonces se medirían en pruebas de habilidad y deporte, sin hacerse daño. Así nació el Torneo de Garabatia.',
  'Desde entonces, los cuatro reinos se reúnen una vez cada dos años. Todos quieren ganar, claro. Pero lo importante es que, gane quien gane, todos vuelven a casa.',
] as const;

export const humans = [
  {
    title: 'Los Capitanes',
    text: 'Humanos que recorren los cuatro reinos y reclutan criaturas para su equipo. Son el personaje con el que se identifica quien juega.',
  },
  {
    title: 'El Cronista',
    text: 'Humano mayor que narra cada fascículo desde su cuaderno. Es la voz de los cuentos y de las reglas, y el hilo que une los fascículos entre sí.',
  },
] as const;
