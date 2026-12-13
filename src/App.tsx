import { useEffect, useState } from 'react';
import { Experience } from './components/Experience';
import { Expertise } from './components/Expertise';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { StackAndCerts } from './components/StackAndCerts';
import { PROFILE_CONTENT, type Language } from './data/profile';

type Theme = 'dark' | 'light';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  const stored = window.localStorage.getItem('theme');
  if (stored === 'dark' || stored === 'light') return stored;
  return 'dark';
}

function getInitialLang(): Language {
  if (typeof window === 'undefined') return 'es';
  const stored = window.localStorage.getItem('lang');
  if (stored === 'es' || stored === 'en') return stored;
  return 'es';
}

export function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [lang, setLang] = useState<Language>(getInitialLang);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem('lang', lang);
  }, [lang]);

  const content = PROFILE_CONTENT[lang];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#090d16] dark:text-slate-100">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'es' ? 'en' : 'es'))}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        nav={content.nav}
      />
      <main>
        <Hero hero={content.hero} />
        <Expertise expertise={content.expertise} />
        <Experience experience={content.experience} />
        <StackAndCerts stack={content.stack} />
        <Projects projects={content.projects} />
      </main>
      <Footer footer={content.footer} />
    </div>
  );
}

export default App;
