'use client';

import { useState } from 'react';
import { asset } from '@/lib/asset';

/** Escena panorámica del Torneo (16:9). Colocar el archivo en public/garabatia-escena.jpg. */
export function SceneImage() {
  const [failed, setFailed] = useState(false);
  return (
    <div className="escena">
      {failed ? (
        <div className="hueco">Aquí irá la ilustración del Torneo de Garabatia</div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={asset('/garabatia-escena.jpg')}
          alt="Ilustración del Torneo de Garabatia: una arena con cuatro zonas de colores y criaturas de fantasía animando"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
