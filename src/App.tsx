import { useCallback, useState } from 'react';
import { useLanguage } from './i18n/LanguageContext';
import { Header } from './components/Header/Header';
import { Hero } from './components/Hero/Hero';
import { Marquee } from './components/Marquee/Marquee';
import { Flavours } from './components/Flavours/Flavours';
import type { ProductInterest } from './components/Flavours/FlavourCard';
import { Shops } from './components/Shops/Shops';
import { Steps } from './components/Steps/Steps';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';

export function App() {
  const { locale } = useLanguage();
  const [interest, setInterest] = useState<{ product: ProductInterest; nonce: number } | null>(null);

  const selectInterest = useCallback((product: ProductInterest) => {
    setInterest({ product, nonce: Date.now() });
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        {locale === 'ar' ? 'انتقل إلى المحتوى' : 'Skip to content'}
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <Flavours onSelect={selectInterest} />
        <Shops />
        <Steps />
        <Contact interest={interest} />
      </main>
      <Footer />
    </>
  );
}
