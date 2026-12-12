import { useEffect, useState } from 'react';
import { DilemmaSection } from './components/DilemmaSection';
import { EventSection } from './components/EventSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ScalingSection } from './components/ScalingSection';
import { SimulatorSection } from './components/SimulatorSection';
import { UnderHoodSection } from './components/UnderHoodSection';
import { TRANSLATIONS, type Lang } from './i18n/translations';

export function App() {
  const [lang, setLang] = useState<Lang>('pt');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  }, [lang]);

  const t = TRANSLATIONS[lang];

  return (
    <div className="app-shell">
      <Navbar
        t={t}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'pt' ? 'en' : 'pt'))}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <main>
        <HeroSection t={t} lang={lang} />
        <EventSection t={t} />
        <DilemmaSection t={t} lang={lang} />
        <SimulatorSection t={t} lang={lang} />
        <UnderHoodSection t={t} lang={lang} />
        <ScalingSection t={t} lang={lang} />
      </main>

      <Footer t={t} />
    </div>
  );
}

export default App;
