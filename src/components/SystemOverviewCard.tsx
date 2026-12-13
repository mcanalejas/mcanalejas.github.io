import { Award, Briefcase, Cloud, Code2, Globe, MapPin } from 'lucide-react';
import type { ProfileSummaryItem } from '../data/profile';

interface SystemOverviewCardProps {
  title: string;
  items: ProfileSummaryItem[];
}

function SummaryIcon({ icon }: { icon: ProfileSummaryItem['icon'] }) {
  const cls = 'h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400';
  switch (icon) {
    case 'briefcase':
      return <Briefcase className={cls} />;
    case 'code':
      return <Code2 className={cls} />;
    case 'cloud':
      return <Cloud className={cls} />;
    case 'award':
      return <Award className={cls} />;
    case 'map':
      return <MapPin className={cls} />;
    case 'globe':
      return <Globe className={cls} />;
  }
}

export function SystemOverviewCard({ title, items }: SystemOverviewCardProps) {
  return (
    <aside
      aria-label={title}
      className="rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-xl shadow-slate-900/5 dark:border-white/10 dark:bg-slate-900/80 dark:shadow-black/40"
    >
      <div className="border-b border-slate-200/80 pb-3 dark:border-white/10">
        <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
          {title}
        </h2>
      </div>

      <dl className="mt-4 divide-y divide-slate-200/70 dark:divide-white/10">
        {items.map((item) => (
          <div key={item.label} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-slate-50 dark:border-white/10 dark:bg-slate-950/60">
              <SummaryIcon icon={item.icon} />
            </div>
            <div className="min-w-0 flex-1">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {item.label}
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-slate-900 dark:text-slate-100">
                {item.value}
              </dd>
            </div>
          </div>
        ))}
      </dl>
    </aside>
  );
}
