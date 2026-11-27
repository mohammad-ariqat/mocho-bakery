import { useLanguage } from '../../i18n/LanguageContext';
import { Icon } from '../brand/Icon';
import './Marquee.css';

export function Marquee() {
  const { t } = useLanguage();
  // Two identical runs let the track loop seamlessly at -50%.
  const run = [...t.marquee, ...t.marquee];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="marquee__run">
            {run.map((word, i) => (
              <li key={`${copy}-${i}`}>
                {word}
                <Icon name="sparkle" size={20} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
