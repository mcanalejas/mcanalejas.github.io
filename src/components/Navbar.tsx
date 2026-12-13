import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import type { Language, ProfileContent } from '../data/profile';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  nav: ProfileContent['nav'];
}

export function Navbar({ lang, onToggleLang, theme, onToggleTheme, nav }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const items = [
    { href: '#expertise', label: nav.expertise },
    { href: '#experience', label: nav.experience },
    { href: '#stack', label: nav.stack },
    { href: '#projects', label: nav.projects },
    { href: '#contact', label: nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-slate-50/80 backdrop-blur-md dark:border-white/10 dark:bg-[#090d16]/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group inline-flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-600 transition group-hover:border-sky-400 dark:text-sky-400">
            MC
          </span>
          <span className="hidden sm:inline">mcanalejas</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'es' ? 'Cambiar idioma a inglés' : 'Switch language to Spanish'}
            className="inline-flex h-9 items-center rounded-lg border border-slate-300/80 bg-white px-2.5 font-mono text-xs font-medium text-slate-700 transition hover:border-sky-500/50 hover:text-sky-600 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
          >
            {lang === 'es' ? 'EN' : 'ES'}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              lang === 'es'
                ? theme === 'dark'
                  ? 'Cambiar a modo claro'
                  : 'Cambiar a modo oscuro'
                : theme === 'dark'
                  ? 'Switch to light mode'
                  : 'Switch to dark mode'
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300/80 bg-white text-slate-700 transition hover:border-sky-500/50 hover:text-sky-600 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              lang === 'es'
                ? mobileOpen
                  ? 'Cerrar menú'
                  : 'Abrir menú'
                : mobileOpen
                  ? 'Close menu'
                  : 'Open menu'
            }
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300/80 bg-white text-slate-700 transition hover:border-sky-500/50 md:hidden dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-300"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-slate-200/80 bg-slate-50 px-4 py-3 md:hidden dark:border-white/10 dark:bg-[#090d16]"
        >
          <div className="flex flex-col gap-1">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200/60 dark:text-slate-300 dark:hover:bg-white/5"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
