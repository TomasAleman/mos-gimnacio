import { business } from '../data/business';
import { WhatsappIcon } from './icons';

export default function WhatsappButton() {
  return (
    <a
      className="whatsapp-fab"
      href={`https://wa.me/${business.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
    >
      <WhatsappIcon />
    </a>
  );
}
