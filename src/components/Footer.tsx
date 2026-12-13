import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { LINKS, type ProfileContent } from '../data/profile';

interface FooterProps {
  footer: ProfileContent['footer'];
}

export function Footer({ footer }: FooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${LINKS.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-20 border-t border-slate-200/80 bg-white py-16 dark:border-white/10 dark:bg-[#090d16]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200/90 bg-slate-50/80 p-8 sm:p-10 dark:border-white/10 dark:bg-slate-900/60">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
            {footer.eyebrow}
          </p>
          <h2 className="mt-2 max-w-2xl text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
            {footer.title}
          </h2>
          <p className="mt-2 max-w-2xl text-base text-slate-600 dark:text-slate-400">
            {footer.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${LINKS.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              <Mail className="h-4 w-4" />
              {LINKS.email}
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-sky-500/50 hover:text-sky-600 dark:border-white/15 dark:bg-slate-950/70 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
            >
              {copied ? (
                <Check className="h-4 w-4 text-emerald-500" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              {copied ? footer.copied : footer.copyEmail}
            </button>

            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-sky-500/50 hover:text-sky-600 dark:border-white/15 dark:bg-slate-950/70 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>

            <a
              href={LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-sky-500/50 hover:text-sky-600 dark:border-white/15 dark:bg-slate-950/70 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 text-center font-mono text-xs text-slate-500 sm:flex-row sm:text-left dark:text-slate-400">
          <span>© {new Date().getFullYear()} Miguel Canalejas de la Cruz</span>
          <span>{footer.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
