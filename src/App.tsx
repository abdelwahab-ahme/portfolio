
import { useEffect, useState } from 'react';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactSection } from './components/ContactSection';
import { DisciplinesSection } from './components/DisciplinesSection';
import { FluidBackground } from './components/FluidBackground';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import {
  PORTFOLIO_PROJECTS,
  PORTFOLIO_CERTIFICATES,
  PORTFOLIO_CONTACT,
} from './data/portfolio';
import { Language, ThemeMode } from './types/portfolio';
import {
  loadLang,
  loadTheme,
  saveLang,
  saveTheme,
} from './utils/storage';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(loadTheme);
  const [lang, setLang] = useState<Language>(loadLang);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    saveLang(lang);
  }, [lang]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  return (
    <div className="relative min-h-screen overflow-x-clip isolate">
      <FluidBackground theme={theme} />
      <Header lang={lang} />

      <main className="relative z-10">
        <Hero
          lang={lang}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onToggleLang={handleToggleLang}
        />

        <MarqueeRibbon lang={lang} />
        <SkillsSection lang={lang} />

        <ProjectsSection
          lang={lang}
          projects={PORTFOLIO_PROJECTS}
        />

        <CertificatesSection
          lang={lang}
          certificates={PORTFOLIO_CERTIFICATES}
        />

        <DisciplinesSection lang={lang} />

        <ContactSection
          lang={lang}
          contact={PORTFOLIO_CONTACT}
        />
      </main>

      <div className="relative z-10">
        <Footer lang={lang} />
      </div>
    </div>
  );
}
