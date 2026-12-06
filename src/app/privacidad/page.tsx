import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Privacidad' };

export default function PrivacidadPage() {
  return (
    <section>
      <div className="wrap">
        <h1>Privacidad</h1>
        <p>
          Si te apuntas al aviso de lanzamiento, guardamos tu correo electrónico solo para escribirte cuando salga Las
          Crónicas de Garabatia y para contarte novedades de Garabatos de Familia. No lo compartimos con nadie.
        </p>
        <p>Puedes darte de baja en cualquier momento desde el propio correo, o pedirnos que lo borremos.</p>
        <p className="nota-peq">
          [Completar antes de publicar: responsable del tratamiento, correo de contacto, servicio de correo usado y
          plazo de conservación.]
        </p>
      </div>
    </section>
  );
}
