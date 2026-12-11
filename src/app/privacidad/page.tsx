import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Privacidad' };

const CONTACT_EMAIL = 'iagoinstict@gmail.com';

export default function PrivacidadPage() {
  return (
    <section>
      <div className="wrap legal">
        <h1>Privacidad</h1>
        <p>
          Esta página explica qué datos recogemos en la web de Las Crónicas de Garabatia, para qué los usamos y qué
          puedes hacer con ellos.
        </p>

        <h2>Quién es el responsable</h2>
        <p>
          Iago Fernández-Cedrón Fernández-Maquieira, a través del proyecto Garabatos de Familia. Contacto:{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>

        <h2>Qué datos recogemos</h2>
        <p>
          Solo tu correo electrónico, y únicamente si lo escribes en el formulario "Avísame" y marcas la casilla de
          aceptación. No pedimos ningún otro dato y no recogemos datos de niños.
        </p>

        <h2>Para qué los usamos</h2>
        <p>
          Para escribirte cuando salga el primer fascículo de Las Crónicas de Garabatia y para contarte novedades de
          Garabatos de Familia. No los usamos para nada más ni los cedemos a nadie con fines propios.
        </p>

        <h2>Por qué podemos usarlos</h2>
        <p>
          Porque tú nos das tu consentimiento al marcar la casilla. Puedes retirarlo cuando quieras, sin que afecte a lo
          anterior.
        </p>

        <h2>Quién más interviene</h2>
        <p>
          Guardamos los correos en MailerLite, el servicio que usamos para enviar los avisos. Te enviará primero un
          correo para confirmar tu dirección. La web está alojada en GitHub Pages, que puede registrar datos técnicos de
          la visita, como la dirección IP. Esta web no usa cookies de seguimiento ni de publicidad.
        </p>

        <h2>Cuánto tiempo los guardamos</h2>
        <p>Hasta que te des de baja o nos pidas que los borremos.</p>

        <h2>Tus derechos</h2>
        <p>
          Puedes darte de baja desde el enlace que verás en cualquiera de nuestros correos. También puedes pedirnos
          acceder a tus datos, corregirlos, borrarlos, limitar su uso, llevártelos u oponerte al tratamiento escribiendo
          a <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Si crees que no hemos tratado bien tus datos,
          puedes reclamar ante la{' '}
          <a href="https://www.aepd.es">Agencia Española de Protección de Datos</a>.
        </p>

        <p className="nota-peq">Última actualización: 11 de diciembre de 2026.</p>
      </div>
    </section>
  );
}
