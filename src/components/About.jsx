import { useReveal } from '../hooks/useReveal';
import { useParallax } from '../hooks/useParallax';
import gymFoto1 from '../assets/gym-foto-1.jpg';
import { business } from '../data/business';

export default function About() {
  const revealRef = useReveal();
  const parallaxRef = useParallax(0.12);

  return (
    <section id="sobre" className="about">
      <div className="about-bg" ref={parallaxRef}>
        <img src={gymFoto1} alt="" aria-hidden="true" />
      </div>
      <div className="about-inner" ref={revealRef} data-reveal-group>
        <span className="section-tag">Sobre nosotros</span>
        <h2 className="section-title">Entrená con propósito</h2>
        <p className="about-text">{business.description}</p>
        <p className="about-text">
          Clases individuales y grupales pensadas para que avances a tu ritmo,
          con el acompañamiento de nuestro equipo en cada sesión.
        </p>
      </div>
    </section>
  );
}
