import { SignupForm } from './SignupForm';

export function SignupSection() {
  return (
    <section id="avisame">
      <div className="wrap">
        <div className="aviso-form">
          <h2>Entérate cuando salga</h2>
          <p>
            Déjanos tu correo y te escribiremos cuando esté listo el primer fascículo. Sin spam y sin compartir tu
            dirección con nadie.
          </p>
          <SignupForm />
        </div>
      </div>
    </section>
  );
}
