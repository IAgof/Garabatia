import type { Metadata } from 'next';
import { DiceDemo } from '@/components/DiceDemo';

export const metadata: Metadata = {
  title: 'Prueba el dado',
  description: 'Tira el dado de símbolos del Torneo de Garabatia y descubre qué hace cada cara.',
};

export default function JuegoPage() {
  return (
    <section>
      <div className="wrap" style={{ textAlign: 'center' }}>
        <h1>Prueba el dado</h1>
        <p className="lema">El dado de símbolos del Torneo de Garabatia. Tíralo y mira qué hace cada cara.</p>
        <DiceDemo />
        <p className="nota-peq" style={{ marginTop: 24 }}>
          Borrador: las reglas se probarán en casa antes de publicar el primer fascículo.
        </p>
      </div>
    </section>
  );
}
