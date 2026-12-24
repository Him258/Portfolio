import { portfolioData } from '../data';
import { WhatsAppIcon } from './Icons';

export function WhatsAppButton() {
  const { profile } = portfolioData;

  return (
    <a
      href={profile.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fab-whatsapp"
      aria-label={`Chat with ${profile.name} on WhatsApp`}
      title="WhatsApp"
    >
      <WhatsAppIcon />
    </a>
  );
}
