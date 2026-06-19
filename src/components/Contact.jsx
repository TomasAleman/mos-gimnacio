import { useReveal } from '../hooks/useReveal';
import { business } from '../data/business';
import { InstagramIcon } from './icons';

export default function Contact() {
  const revealRef = useReveal();

  return (
    <section id="contacto" className="contact">
      <div className="contact-inner" ref={revealRef} data-reveal-group>
        <div className="contact-info">
          <span className="section-tag">Contacto</span>
          <h2 className="section-title">Vení a entrenar a MOS</h2>
          <p className="about-text">{business.zone}</p>
          <p className="contact-placeholder">
            Dirección exacta: [TU DIRECCIÓN AQUÍ]
          </p>
          <a
            className="btn btn-primary"
            href={`https://wa.me/${business.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Escribinos por WhatsApp
          </a>
          <a
            className="contact-instagram"
            href={business.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram de MOS"
          >
            <InstagramIcon />
          </a>
        </div>
        <div className="contact-map">
          <iframe
            title="Ubicación de MOS Gimnasio"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(
              business.mapQuery
            )}&z=14&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
