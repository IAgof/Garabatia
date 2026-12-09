'use client';

import { useState } from 'react';
import { asset } from '@/lib/asset';

/** Logo de marca. Colocar el archivo original en public/logo-garabatos.jpg. Si falta, no se muestra. */
export function LogoImage() {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={asset('/logo-garabatos.jpg')} alt="" width={44} height={44} onError={() => setFailed(true)} />
  );
}
