import { ArrowUpRight, Award, GraduationCap } from 'lucide-react';
import { LINKS, type ProfileContent } from '../data/profile';

interface StackAndCertsProps {
  stack: ProfileContent['stack'];
}

export function StackAndCerts({ stack }: StackAndCertsProps) {
  return (
    <section id="stack" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
            {stack.eyebrow}
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
            {stack.title}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">{stack.subtitle}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stack.categories.map((category) => (
            <div
              key={category.name}
              className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-white/10 dark:bg-slate-900/60"
            >
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {category.name}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-800 dark:border-white/10 dark:bg-slate-950/70 dark:text-slate-200"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-sky-500/30 bg-gradient-to-br from-sky-500/10 via-white to-white p-6 lg:col-span-5 dark:from-sky-500/10 dark:via-slate-900/80 dark:to-slate-900/80">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                <Award className="h-4 w-4" />
                {stack.certification.eyebrow}
              </div>
              <h3 className="mt-3 text-lg font-semibold text-slate-950 dark:text-white">
                {stack.certification.name}
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {stack.certification.issuer} · {stack.certification.issued}
              </p>
            </div>

            <a
              href={LINKS.credlyAz900}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-sky-600 transition hover:text-sky-500 dark:text-sky-400 dark:hover:text-sky-300"
            >
              {stack.certification.cta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 lg:col-span-7 dark:border-white/10 dark:bg-slate-900/60">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <GraduationCap className="h-4 w-4 text-sky-500" />
              {stack.education.title}
            </div>

            <div className="mt-4 divide-y divide-slate-200/80 dark:divide-white/10">
              {stack.education.items.map((edu) => (
                <div
                  key={edu.degree}
                  className="flex flex-col justify-between gap-1 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-start"
                >
                  <div className="space-y-1">
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {edu.degree}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">{edu.school}</div>
                    {edu.note && (
                      <div className="pt-1 text-xs text-slate-600 dark:text-slate-400">
                        <span>{edu.note}</span>
                        {edu.link && (
                          <>
                            {' · '}
                            <a
                              href={edu.link.href}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-0.5 font-medium text-sky-600 transition hover:text-sky-500 dark:text-sky-400 dark:hover:text-sky-300"
                            >
                              {edu.link.label}
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                  <span className="shrink-0 font-mono text-xs text-slate-500 dark:text-slate-400">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
