import { useReveal } from '../hooks/useReveal';
import { services, business } from '../data/business';

export default function Services() {
  const revealRef = useReveal({ stagger: 110 });

  return (
    <section id="planes" className="services">
      <div className="section-head">
        <span className="section-tag">Planes</span>
        <h2 className="section-title">Elegí cómo entrenar</h2>
      </div>
      <div className="services-grid" ref={revealRef} data-reveal-group>
        {services.map((service) => (
          <article key={service.title} className="service-card">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <span className="service-price">{service.price}</span>
            <a
              className="btn btn-outline"
              href={`https://wa.me/${business.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultar por WhatsApp
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
