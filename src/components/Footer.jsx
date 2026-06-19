import { business } from '../data/business';
import { InstagramIcon } from './icons';

export default function Footer() {
  return (
    <footer className="footer">
      <img src="/logo-simple.png" alt="MOS Gimnasio" className="footer-logo" />
      <p>
        © {new Date().getFullYear()} {business.name} Gimnasio · {business.zone}
      </p>
      <a
        href={business.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram de MOS"
        className="footer-instagram"
      >
        <InstagramIcon />
      </a>
    </footer>
  );
}
