import { Cloud, Network, Sparkles, Terminal } from 'lucide-react';
import type { ExpertiseItem, ProfileContent } from '../data/profile';

interface ExpertiseProps {
  expertise: ProfileContent['expertise'];
}

function ExpertiseIcon({ icon }: { icon: ExpertiseItem['icon'] }) {
  const cls = 'h-5 w-5 text-sky-600 dark:text-sky-400';
  switch (icon) {
    case 'network':
      return <Network className={cls} />;
    case 'terminal':
      return <Terminal className={cls} />;
    case 'cloud':
      return <Cloud className={cls} />;
    case 'sparkles':
      return <Sparkles className={cls} />;
  }
}

export function Expertise({ expertise }: ExpertiseProps) {
  return (
    <section id="expertise" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
            {expertise.eyebrow}
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
            {expertise.title}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">{expertise.subtitle}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {expertise.items.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition hover:border-sky-500/40 hover:shadow-lg hover:shadow-sky-500/5 dark:border-white/10 dark:bg-slate-900/60 dark:hover:border-sky-400/30"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/20 bg-sky-500/10">
                    <ExpertiseIcon icon={item.icon} />
                  </div>
                  <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
                    {item.index}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold text-slate-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>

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
