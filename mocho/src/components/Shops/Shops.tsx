import type { CSSProperties } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useReveal } from '../../hooks/useReveal';
import { Icon } from '../brand/Icon';
import './Shops.css';

const POINT_ICONS = ['box', 'seal', 'mix'] as const;

export function Shops() {
  const { t } = useLanguage();
  const headRef = useReveal<HTMLDivElement>();
  const listRef = useReveal<HTMLUListElement>();

  return (
    <section id="shops" className="shops band" aria-labelledby="shops-title">
      <div className="container">
        <div ref={headRef} className="shops__head reveal">
          <h2 id="shops-title">{t.shops.title}</h2>
          <p className="shops__lead">{t.shops.lead}</p>
        </div>

        <ul ref={listRef} className="shops__points reveal">
          {t.shops.points.map((point, i) => (
            <li key={point.title} style={{ '--i': i } as CSSProperties}>
              <span className="shops__icon">
                <Icon name={POINT_ICONS[i] ?? 'check'} size={28} />
              </span>
              <h3>{point.title}</h3>
              <p>{point.body}</p>
            </li>
          ))}
        </ul>

        <div className="shops__action">
          <a href="#contact" className="btn btn--blue">
            {t.shops.cta}
            <Icon name="arrow" size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
