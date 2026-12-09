# Las Crónicas de Garabatia (web)

Next.js (App Router) + React + TypeScript. Se exporta como sitio estático: sirve en Cloudflare Pages, Netlify, GitHub Pages o cualquier hosting plano.

## Arrancar

    npm install
    npm run dev          # desarrollo
    npm run typecheck    # tipos
    npm test             # tests del motor del dado
    npm run build        # genera la carpeta out/

## Estructura

- `src/content/`: datos tipados (reinos, textos de la home). Añadir un reino aquí crea su página y su tarjeta.
- `src/game/`: lógica del juego en TypeScript puro, sin React, con tests. Aquí crecerán cartas, tablero y reglas.
- `src/components/`: componentes de interfaz.
- `src/app/`: rutas (`/`, `/reinos/[slug]`, `/juego`, `/privacidad`), sitemap y robots.
- `src/lib/`: configuración del sitio y envío del formulario.

## Antes de publicar

1. Copiar `.env.example` a `.env.local` y poner `NEXT_PUBLIC_SITE_URL` y `NEXT_PUBLIC_SIGNUP_ENDPOINT` (la URL `action` del formulario incrustado de MailerLite). Sin endpoint, el formulario es una demo y no guarda nada. En GitHub Pages, definir la variable `SIGNUP_ENDPOINT` en Settings > Secrets and variables > Actions > Variables.
2. Poner en `public/`: `logo-garabatos.jpg` y `garabatia-escena.jpg` (16:9).
3. Completar `src/app/privacidad/page.tsx`.
4. Las reglas del dado son un borrador pendiente de prueba en casa.
