/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  PROFILE_DATA,
  type Language,
  type ProjectItem,
} from './data/portfolioData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { WorkShowcase } from './components/WorkShowcase';
import { CapabilitiesAndAbout } from './components/CapabilitiesAndAbout';
import { ProjectLightbox } from './components/ProjectLightbox';
import { SiteVideoBackground } from './components/DynamicVideoBackdrop';
import {
  ContactFooterSection,
  ContactModal,
} from './components/ContactAndCustomize';

const THEME_STORAGE_KEY = 'aymane_portfolio_theme_v2';
const LANG_STORAGE_KEY = 'aymane_portfolio_lang_v1';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light') return false;
    } catch {
      // ignore storage errors
    }
    return true;
  });

  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'fr') return saved;
    } catch {
      // ignore storage errors
    }
    return 'fr';
  });

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [isDark, lang]);

  const toggleLanguage = () => setLang((prev) => (prev === 'fr' ? 'en' : 'fr'));

  return (
    <div className="relative min-h-screen overflow-x-clip text-zinc-900 transition-colors duration-200 dark:text-zinc-100">
      <SiteVideoBackground isDark={isDark} />

      <div className="relative z-10">
        <Header
          brandTitle={PROFILE_DATA.studioBrand}
          lang={lang}
          onOpenContact={() => setIsContactOpen(true)}
        />

        <main>
          <HeroSection
            profile={PROFILE_DATA}
            lang={lang}
            isDark={isDark}
            onToggleLanguage={toggleLanguage}
            onToggleTheme={() => setIsDark((prev) => !prev)}
            onOpenContact={() => setIsContactOpen(true)}
          />

          <WorkShowcase
            lang={lang}
            onSelectProject={(project) => setSelectedProject(project)}
          />

          <CapabilitiesAndAbout lang={lang} />
        </main>

        <ContactFooterSection
          profile={PROFILE_DATA}
          lang={lang}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onToggleLanguage={toggleLanguage}
          onOpenContact={() => setIsContactOpen(true)}
        />
      </div>

      <ProjectLightbox
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(project) => setSelectedProject(project)}
      />

      <ContactModal
        isOpen={isContactOpen}
        lang={lang}
        recipientEmail={PROFILE_DATA.email}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
