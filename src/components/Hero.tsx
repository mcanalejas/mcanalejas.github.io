import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, MapPin } from 'lucide-react';
import { LINKS, type ProfileContent } from '../data/profile';
import { SystemOverviewCard } from './SystemOverviewCard';

interface HeroProps {
  hero: ProfileContent['hero'];
}

export function Hero({ hero }: HeroProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${LINKS.email}`;
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 dark:border-white/10"
    >
      <div className="bg-tech-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_78%)]" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-sky-500/15 blur-3xl dark:bg-sky-500/10" />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white/80 px-3 py-1 text-xs font-medium text-slate-700 backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <MapPin className="h-3.5 w-3.5 text-sky-500" />
              <span>{hero.status}</span>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
                {hero.eyebrow}
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
                {hero.headline}
              </h1>
              <p className="text-lg font-medium text-slate-700 sm:text-xl dark:text-slate-300">
                {hero.subheadline}
              </p>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {hero.summary}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <Linkedin className="h-4 w-4" />
                {hero.ctaLinkedIn}
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={LINKS.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-sky-500/50 hover:text-sky-600 dark:border-white/15 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
              >
                <Github className="h-4 w-4" />
                {hero.ctaGitHub}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-sky-500/50 hover:text-sky-600 dark:border-white/15 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copied ? hero.ctaCopied : hero.ctaCopyEmail}
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 pt-4 sm:max-w-lg sm:grid-cols-3">
              {hero.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-slate-200/80 bg-white/70 px-3 py-3 dark:border-white/10 dark:bg-slate-900/50"
                >
                  <div className="font-mono text-base font-semibold text-slate-950 sm:text-lg dark:text-white">
                    {metric.value}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <SystemOverviewCard title={hero.summaryCardTitle} items={hero.summaryItems} />
          </div>
        </div>
      </div>
    </section>
  );
}
