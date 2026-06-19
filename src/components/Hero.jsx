import heroVideo from '../assets/hero.mp4';
import { business } from '../data/business';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <video
        className="hero-video"
        src={heroVideo}
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="hero-eyebrow">{business.zone}</p>
        <h1 className="hero-title">{business.slogan}</h1>
        <p className="hero-subtitle">{business.description}</p>
        <div className="hero-actions">
          <a
            className="btn btn-primary"
            href={`https://wa.me/${business.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Empieza hoy
          </a>
          <a className="btn btn-ghost" href="#planes">
            Ver planes
          </a>
        </div>
      </div>
      <div className="hero-scroll-hint">
        <span />
      </div>
    </section>
  );
}
