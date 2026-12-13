import Link from 'next/link';
import { KingdomCard } from '@/components/KingdomCard';
import { SceneImage } from '@/components/SceneImage';
import { SignupSection } from '@/components/SignupSection';
import { SymbolIcon } from '@/components/SymbolIcon';
import { fasciculoParts, humans, originStory, torneoSteps } from '@/content/home';
import { kingdoms } from '@/content/kingdoms';
import { DICE_EFFECT, DICE_FACES } from '@/game/dice';
import { site } from '@/lib/site';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <SceneImage />
          <span className="etiqueta">Fantasía para imprimir y jugar en familia</span>
          <h1>{site.title}</h1>
          <p className="lema">
            Cuatro reinos compiten cada dos años en el Torneo de Garabatia. Cada fascículo es el kit de un reino: un
            cuento, una manualidad, un juego de mesa y cromos para coleccionar. Todos encajan en el mismo tablero.
          </p>
          <Link className="btn" href="/#avisame">
            Quiero que me avisen cuando salga
          </Link>
          <p className="nota-peq" style={{ marginTop: 14 }}>
            Para familias con niños de 6 a 12 años. Primer lanzamiento, gratis: El Pergamino del Torneo ({site.launch.label}).
          </p>
        </div>
      </section>

      <section id="origen">
        <div className="wrap historia">
          <h2>El origen del Torneo</h2>
          {originStory.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <h3 style={{ marginTop: '1.6em' }}>Quién juega y quién cuenta</h3>
          <div className="cuadricula dos">
            {humans.map((h) => (
              <div className="tarjeta" key={h.title}>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="fondo-blanco" id="reinos">
        <div className="wrap">
          <h2>Los cuatro reinos</h2>
          <p>Uno por cada color de nuestro logo. Cada reino tiene su deporte fantástico y sus criaturas.</p>
          <div className="reinos">
            {kingdoms.map((k) => (
              <KingdomCard key={k.slug} kingdom={k} />
            ))}
          </div>
        </div>
      </section>

      <section id="fasciculo">
        <div className="wrap">
          <h2>Qué trae cada fascículo</h2>
          <p>Cada fascículo de reino (del 1 al 4) es un PDF de 10 a 12 páginas para imprimir en casa, pensado para jugar sin prisas.</p>
          <div className="cuadricula">
            {fasciculoParts.map((p, i) => (
              <div className="tarjeta" key={p.title}>
                <span className="num">{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 20 }}>
            <strong>Antes de todos ellos, el fascículo 0, gratis.</strong> El Pergamino del Torneo trae el mapa de
            Garabatia, el tablero base, el dado de símbolos y las reglas sencillas y avanzadas.
          </p>
        </div>
      </section>

      <section className="fondo-blanco" id="juego">
        <div className="wrap">
          <h2>El Torneo, en tres frases</h2>
          <div className="cuadricula tres">
            {torneoSteps.map((s, i) => (
              <div className="tarjeta" key={s.title}>
                <span className="num">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <ul className="dado" aria-label="Símbolos del dado">
            {DICE_FACES.map((face) => (
              <li key={face}>
                <SymbolIcon face={face} />
                {DICE_EFFECT[face].label}
              </li>
            ))}
          </ul>
          <p className="nota-peq" style={{ marginTop: 18 }}>
            Las reglas del primer fascículo aún se están afinando y se probarán en casa antes de publicarlas.{' '}
            <Link href="/juego/">Prueba el dado</Link>.
          </p>
        </div>
      </section>

      <SignupSection />

      <section className="fondo-blanco" id="familia" style={{ padding: '40px 0' }}>
        <div className="wrap">
          <h2>Hecho en familia</h2>
          <p>
            Soy Iago, padre de dos. Creo estos juegos para ratos en casa con mis hijos: sin pantallas, con tijeras,
            lápices y ganas de jugar. Los materiales se hacen con ayuda de IA y se prueban en casa antes de
            publicarlos.
          </p>
        </div>
      </section>
    </>
  );
}
