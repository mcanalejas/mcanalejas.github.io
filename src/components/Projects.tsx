import { ArrowUpRight } from 'lucide-react';
import type { ProfileContent } from '../data/profile';

interface ProjectsProps {
  projects: ProfileContent['projects'];
}

export function Projects({ projects }: ProjectsProps) {
  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-slate-200/80 bg-slate-100/50 py-16 sm:py-24 dark:border-white/10 dark:bg-slate-950/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
            {projects.eyebrow}
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
            {projects.title}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">{projects.subtitle}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {projects.items.map((project) => (
            <article
              key={project.title}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition hover:border-sky-500/40 dark:border-white/10 dark:bg-slate-900/60 dark:hover:border-sky-400/30"
            >
              <div>
                <span className="inline-block rounded-full border border-sky-500/25 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-sky-700 dark:text-sky-300">
                  {project.badge}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-slate-950 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.description}
                </p>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-slate-950/60 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {project.href && project.linkLabel && (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 transition hover:text-sky-500 dark:text-sky-400 dark:hover:text-sky-300"
                  >
                    {project.linkLabel}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
