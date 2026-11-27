import { useLanguage } from '../../i18n/LanguageContext';
import { siteConfig } from '../../config/site';
import { Logo } from '../brand/Logo';
import { Icon } from '../brand/Icon';
import './Footer.css';

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__brand">
          <Logo size="md" />
          <p>{t.footer.tagline}</p>
        </div>
        <nav className="footer__nav" aria-label="Footer">
          <a href="#flavours">{t.nav.flavours}</a>
          <a href="#shops">{t.nav.shops}</a>
          <a href="#order">{t.nav.order}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <a className="footer__social" href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label={`Instagram @${siteConfig.instagramHandle}`}>
          <Icon name="instagram" size={26} />
        </a>
      </div>
      <p className="footer__legal container">
        © {year} {siteConfig.brand}. {t.footer.rights}
      </p>
    </footer>
  );
}
