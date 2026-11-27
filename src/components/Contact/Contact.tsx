import type { ReactNode } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { siteConfig } from '../../config/site';
import { useReveal } from '../../hooks/useReveal';
import { Croissant } from '../brand/Croissant';
import { Icon } from '../brand/Icon';
import type { ProductInterest } from '../Flavours/FlavourCard';
import { ContactForm } from './ContactForm';
import './Contact.css';

interface Channel {
  icon: Parameters<typeof Icon>[0]['name'];
  label: string;
  value: ReactNode;
}

export function Contact({ interest }: { interest: { product: ProductInterest; nonce: number } | null }) {
  const { t } = useLanguage();
  const c = t.contact;
  const cardRef = useReveal<HTMLDivElement>(0.1);

  const channels: Channel[] = [
    {
      icon: 'instagram',
      label: c.channels.instagram,
      value: (
        <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" dir="ltr">
          @{siteConfig.instagramHandle}
        </a>
      ),
    },
  ];
  if (siteConfig.whatsappNumber) {
    channels.push({
      icon: 'whatsapp',
      label: c.channels.whatsapp,
      value: (
        <a href={`https://wa.me/${siteConfig.whatsappNumber}`} target="_blank" rel="noopener noreferrer" dir="ltr">
          +{siteConfig.whatsappNumber}
        </a>
      ),
    });
  }
  if (siteConfig.phoneDisplay) {
    channels.push({ icon: 'phone', label: c.channels.phone, value: <span dir="ltr">{siteConfig.phoneDisplay}</span> });
  }
  if (siteConfig.email) {
    channels.push({ icon: 'mail', label: c.channels.email, value: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> });
  }
  channels.push({ icon: 'pin', label: c.channels.location, value: c.channels.locationValue });

  return (
    <section id="contact" className="contact band" aria-labelledby="contact-title">
      <div className="contact__inner container">
        <div className="contact__intro">
          <h2 id="contact-title">{c.title}</h2>
          <p className="contact__lead">{c.lead}</p>
          <ul className="contact__channels">
            {channels.map((ch) => (
              <li key={ch.label}>
                <span className="contact__channel-icon">
                  <Icon name={ch.icon} size={22} />
                </span>
                <span>
                  <span className="contact__channel-label">{ch.label}</span>
                  <span className="contact__channel-value">{ch.value}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="contact__art" aria-hidden="true">
            <Croissant />
          </div>
        </div>

        <div ref={cardRef} className="contact__card reveal">
          <ContactForm interest={interest} />
        </div>
      </div>
    </section>
  );
}

