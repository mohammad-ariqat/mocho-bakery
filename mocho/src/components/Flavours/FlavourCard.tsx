import type { CSSProperties } from 'react';
import type { Flavour } from '../../i18n/content';
import { useTilt } from '../../hooks/useTilt';
import { Icon } from '../brand/Icon';
import chocolatePack from '../../assets/pack-chocolate.jpg';
import zaatarPack from '../../assets/pack-zaatar.jpg';

export type ProductInterest = 'croissants' | 'cupcakes';

const THEME: Record<Flavour['id'], { color: string; image: string }> = {
  chocolate: { color: 'var(--navy)', image: chocolatePack },
  zaatar: { color: 'var(--green)', image: zaatarPack },
};

interface FlavourCardProps {
  flavour: Flavour;
  ctaLabel: string;
  onSelect: (interest: ProductInterest) => void;
}

export function FlavourCard({ flavour, ctaLabel, onSelect }: FlavourCardProps) {
  const ref = useTilt<HTMLElement>({ max: 8 });
  const theme = THEME[flavour.id];

  return (
    <article ref={ref} className="flavour" style={{ '--card': theme.color } as CSSProperties}>
      <div className="flavour__body">
        <div className="flavour__media">
          <img src={theme.image} alt={flavour.name} width={768} height={1024} loading="lazy" decoding="async" />
        </div>

        <div className="flavour__text">
          <ul className="flavour__tags">
            {flavour.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <h3>{flavour.name}</h3>
          <p className="flavour__alt" lang={/[؀-ۿ]/.test(flavour.nameAlt) ? 'ar' : 'en'}>
            {flavour.nameAlt}
          </p>
          <p className="flavour__desc">{flavour.description}</p>
          <a href="#contact" className="flavour__cta" onClick={() => onSelect('croissants')}>
            {ctaLabel}
            <Icon name="arrow" size={18} />
          </a>
        </div>
        <span className="flavour__glare" aria-hidden="true" />
      </div>
    </article>
  );
}
