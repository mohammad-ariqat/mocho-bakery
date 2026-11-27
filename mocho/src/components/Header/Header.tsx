import { useEffect, useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { Logo } from '../brand/Logo';
import { Icon } from '../brand/Icon';
import './Header.css';

export function Header() {
  const { t, toggleLocale } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const links = [
    { href: '#flavours', label: t.nav.flavours },
    { href: '#shops', label: t.nav.shops },
    { href: '#order', label: t.nav.order },
    { href: '#contact', label: t.nav.contact },
  ];

  const close = () => setOpen(false);

  return (
    <header className={`header ${scrolled ? 'header--solid' : ''} ${open ? 'header--open' : ''}`}>
      <div className="header__inner container">
        <a href="#top" className="header__brand" onClick={close}>
          <Logo size="sm" showTagline={false} />
        </a>

        <nav id="site-nav" className="header__nav" aria-label="Main">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={close}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn header__cta" onClick={close}>
            {t.nav.cta}
          </a>
        </nav>

        <div className="header__tools">
          <button type="button" className="header__lang" onClick={toggleLocale}>
            {t.nav.langSwitch}
          </button>
          <button
            type="button"
            className="header__burger"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  );
}
