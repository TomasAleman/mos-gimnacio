import { useReveal } from '../hooks/useReveal';
import gym1 from '../assets/gym-1.jpg';
import gymPanoramica from '../assets/gym-panoramica.png';

const images = [
  { src: gymPanoramica, alt: 'Instalaciones de MOS Gimnasio' },
  { src: gym1, alt: 'Entrenamiento funcional en MOS Gimnasio' },
];

export default function Gallery() {
  const revealRef = useReveal({ stagger: 100 });

  return (
    <section id="galeria" className="gallery">
      <div className="section-head">
        <span className="section-tag">Galería</span>
        <h2 className="section-title">Así se entrena en MOS</h2>
      </div>
      <div className="gallery-grid" ref={revealRef} data-reveal-group>
        {images.map((img) => (
          <div className="gallery-item" key={img.src}>
            <img src={img.src} alt={img.alt} loading="lazy" />
          </div>
        ))}
        <div className="gallery-item gallery-placeholder">
          <span>[ TUS FOTOS AQUÍ ]</span>
        </div>
      </div>
    </section>
  );
}
