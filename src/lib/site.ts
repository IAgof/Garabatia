export const site = {
  name: 'Garabatos de Familia',
  title: 'Las Crónicas de Garabatia',
  tagline: 'Cosas para hacer en familia',
  description:
    'Fascículos de fantasía para imprimir, montar y jugar en familia. Cuatro reinos, un torneo y un tablero que crece con cada entrega.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  shopUrl: 'https://payhip.com/GarabatosdeFamilia',
  launch: { label: 'sábado 6 de febrero de 2027', iso: '2027-02-06' },
  /** Endpoint del servicio de correo. Si no existe, el formulario funciona en modo demo. */
  signupEndpoint: process.env.NEXT_PUBLIC_SIGNUP_ENDPOINT ?? '',
  /** Nombre del campo del correo en el formulario del servicio (MailerLite: fields[email]). */
  signupField: process.env.NEXT_PUBLIC_SIGNUP_FIELD ?? 'fields[email]',
} as const;
