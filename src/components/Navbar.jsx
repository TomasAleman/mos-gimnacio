import { useEffect, useState } from 'react';
import { business } from '../data/business';
import { InstagramIcon, WhatsappIcon } from './icons';

const links = [
  { href: '#sobre', label: 'Nosotros' },
  { href: '#planes', label: 'Planes' },
  { href: '#horarios', label: 'Horarios' },
  { href: '#galeria', label: 'Galería' },
  { href: '#contacto', label: 'Contacto' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-inner">
        <a href="#hero" className="navbar-brand">
          <img src="/logo-simple.png" alt="MOS Gimnasio" />
        </a>
        <nav className={`navbar-links ${open ? 'navbar-links-open' : ''}`}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="navbar-socials">
          <a
            href={business.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram de MOS"
          >
            <InstagramIcon />
          </a>
          <a
            href={`https://wa.me/${business.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp de MOS"
          >
            <WhatsappIcon className="icon-whatsapp" />
          </a>
        </div>
        <button
          className="navbar-toggle"
          aria-label="Abrir menú"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
