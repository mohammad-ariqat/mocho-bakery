import type { CSSProperties, ReactNode } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useReveal } from '../../hooks/useReveal';
import { FlavourCard, type ProductInterest } from './FlavourCard';
import './Flavours.css';

export function Flavours({ onSelect }: { onSelect: (interest: ProductInterest) => void }) {
  const { t } = useLanguage();
  const headRef = useReveal<HTMLDivElement>();

  return (
    <section id="flavours" className="flavours band" aria-labelledby="flavours-title">
      <div className="container">
        <div ref={headRef} className="section-head reveal">
          <h2 id="flavours-title">{t.flavours.title}</h2>
          <p>{t.flavours.lead}</p>
        </div>
        <div className="flavours__grid">
          {t.flavours.items.map((flavour, index) => (
            <RevealCard key={flavour.id} delay={index * 120}>
              <FlavourCard flavour={flavour} ctaLabel={t.flavours.cta} onSelect={onSelect} />
            </RevealCard>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Wrapper so each card reveals independently without sharing a ref with the tilt hook. */
function RevealCard({ children, delay }: { children: ReactNode; delay: number }) {
  const ref = useReveal<HTMLDivElement>(0.2);
  return (
    <div ref={ref} className="flavours__cell reveal" style={{ '--delay': `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}
