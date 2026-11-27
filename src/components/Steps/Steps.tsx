import type { CSSProperties } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useReveal } from '../../hooks/useReveal';
import { Icon } from '../brand/Icon';
import './Steps.css';

const STEP_ICONS = ['chat', 'check', 'smile'] as const;

export function Steps() {
  const { t } = useLanguage();
  const ref = useReveal<HTMLOListElement>();

  return (
    <section id="order" className="steps band" aria-labelledby="steps-title">
      <div className="container">
        <h2 id="steps-title" className="steps__title">
          {t.steps.title}
        </h2>
        <ol ref={ref} className="steps__list reveal">
          {t.steps.items.map((step, i) => (
            <li key={step.title} style={{ '--i': i } as CSSProperties}>
              <span className="steps__icon">
                <Icon name={STEP_ICONS[i] ?? 'check'} size={30} />
              </span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
