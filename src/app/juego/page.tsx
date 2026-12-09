import type { Metadata } from 'next';
import Link from 'next/link';
import { DiceDemo } from '@/components/DiceDemo';
import { FaceGuide } from '@/components/FaceGuide';

export const metadata: Metadata = {
  title: 'Prueba el dado',
  description: 'Conoce las seis caras del dado de símbolos del Torneo de Garabatia y tíralo para ver qué reino te toca.',
};

export default function JuegoPage() {
  return (
    <>
      <section>
        <div className="wrap">
          <h1>Prueba el dado</h1>
          <p className="lema" style={{ marginLeft: 0 }}>
            El dado de símbolos del Torneo de Garabatia. Estas son sus seis caras y lo que hace cada una.
          </p>
          <FaceGuide />
          <p style={{ marginTop: 20 }}>
            <strong>Cómo se usa:</strong> el tablero es un camino circular con casillas de los cuatro colores. Cada
            símbolo de reino te lleva a la siguiente casilla de su color: Sol al amarillo, Hoja al verde, Ola al azul y
            Llama al rojo. <Link href="/#juego">Ver cómo se juega el Torneo</Link>.
          </p>
        </div>
      </section>

      <section className="fondo-blanco">
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h2>Ahora, tíralo</h2>
          <DiceDemo />
          <p className="nota-peq" style={{ marginTop: 24 }}>
            Borrador: las reglas se probarán en casa antes de publicar el primer fascículo.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h2>¿Quieres jugar de verdad?</h2>
          <p>Conoce los cuatro reinos o déjanos tu correo y te avisamos cuando salga el primer fascículo.</p>
          <p className="acciones">
            <Link className="btn" href="/#reinos">
              Conocer los reinos
            </Link>
            <Link className="btn claro-borde" href="/#avisame">
              Avísame
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
