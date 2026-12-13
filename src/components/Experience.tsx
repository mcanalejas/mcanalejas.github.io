import { Briefcase } from 'lucide-react';
import type { ProfileContent } from '../data/profile';

interface ExperienceProps {
  experience: ProfileContent['experience'];
}

export function Experience({ experience }: ExperienceProps) {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-y border-slate-200/80 bg-slate-100/50 py-16 sm:py-24 dark:border-white/10 dark:bg-slate-950/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
            {experience.eyebrow}
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
            {experience.title}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">{experience.subtitle}</p>
        </div>

        <div className="mt-10 space-y-6">
          {experience.items.map((item) => (
            <article
              key={`${item.company}-${item.period}`}
              className="relative rounded-2xl border border-slate-200/90 bg-white p-6 transition hover:border-sky-500/30 dark:border-white/10 dark:bg-slate-900/60"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
                      {item.role}
                    </h3>
                    {item.current && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        {experience.currentLabel}
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5 font-medium text-sky-700 dark:text-sky-400">
                      <Briefcase className="h-3.5 w-3.5 shrink-0" />
                      {item.company}
                    </span>
                    {item.client && (
                      <span className="text-slate-600 dark:text-slate-300">{item.client}</span>
                    )}
                    <span className="text-slate-500 dark:text-slate-400">{item.location}</span>
                  </div>
                </div>

                <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                  {item.period}
                </span>
              </div>

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500 dark:bg-sky-400" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-white/10 dark:bg-slate-950/60 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
