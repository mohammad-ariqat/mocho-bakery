import { useLanguage } from '../../i18n/LanguageContext';
import { Icon } from '../brand/Icon';
import { PackStage } from './PackStage';
import './Hero.css';

export function Hero() {
  const { t } = useLanguage();
  const [chocolate, zaatar] = t.flavours.items;

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__streak" aria-hidden="true" />
      <div className="hero__inner container">
        <div className="hero__copy">
          <p className="hero__kicker">
            <Icon name="sparkle" size={18} /> {t.hero.kicker}
          </p>
          <h1 id="hero-title" className="hero__title">
            <span>{t.hero.titleTop}</span>
            <span className="hero__title-accent">{t.hero.titleBottom}</span>
          </h1>
          <p className="hero__lead">{t.hero.lead}</p>
          <div className="hero__actions">
            <a href="#contact" className="btn">
              {t.hero.primary}
              <Icon name="arrow" size={20} />
            </a>
            <a href="#flavours" className="btn btn--ghost">
              {t.hero.secondary}
            </a>
          </div>
          <ul className="hero__badges">
            {t.hero.badges.map((badge) => (
              <li key={badge}>
                <Icon name="check" size={18} />
                {badge}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__visual">
          <PackStage chocolateAlt={chocolate?.name ?? ''} zaatarAlt={zaatar?.name ?? ''} />
        </div>
      </div>
    </section>
  );
}
