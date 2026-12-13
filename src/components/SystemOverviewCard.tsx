import { useState } from 'react';
import { Terminal } from 'lucide-react';
import type { SystemTab } from '../data/profile';

interface SystemOverviewCardProps {
  tabs: SystemTab[];
}

export function SystemOverviewCard({ tabs }: SystemOverviewCardProps) {
  const [activeId, setActiveId] = useState<SystemTab['id']>(tabs[0].id);
  const current = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  const getValueColor = (accent?: 'sky' | 'emerald' | 'amber') => {
    if (accent === 'sky') return 'text-sky-700 dark:text-sky-400';
    if (accent === 'emerald') return 'text-emerald-700 dark:text-emerald-400';
    if (accent === 'amber') return 'text-amber-700 dark:text-amber-400';
    return 'text-slate-700 dark:text-slate-200';
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-xl shadow-slate-900/5 dark:border-white/10 dark:bg-slate-900/80 dark:shadow-black/40">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-100/80 px-4 py-3 dark:border-white/10 dark:bg-slate-950/70">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400/80" />
          <span className="ml-1.5 inline-flex items-center gap-1.5 whitespace-nowrap font-mono text-xs text-slate-500 dark:text-slate-400">
            <Terminal className="h-3.5 w-3.5 shrink-0" />
            system-overview
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
          {current.status}
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Engineering domains"
        className="flex flex-wrap gap-1 border-b border-slate-200/80 bg-slate-50/80 px-3 py-2 dark:border-white/10 dark:bg-slate-950/40"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === current.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(tab.id)}
              className={`rounded-md px-2.5 py-1 font-mono text-xs transition ${
                isActive
                  ? 'bg-sky-500/15 font-medium text-sky-700 ring-1 ring-sky-500/30 dark:text-sky-300'
                  : 'text-slate-500 hover:bg-slate-200/60 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="space-y-4 p-5">
        <div className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {current.title}
        </div>

        <dl className="space-y-2.5 font-mono text-xs sm:text-[13px]">
          {current.lines.map((line) => (
            <div
              key={line.key}
              className="grid grid-cols-1 gap-1 rounded-lg border border-slate-200/70 bg-slate-50/70 px-3 py-2 sm:grid-cols-[120px_1fr] sm:items-baseline sm:gap-3 dark:border-white/5 dark:bg-slate-950/50"
            >
              <dt className="text-slate-500 dark:text-slate-400">{line.key}</dt>
              <dd className={`font-medium break-words ${getValueColor(line.accent)}`}>
                {line.value}
              </dd>
            </div>
          ))}
        </dl>

        <p className="border-t border-slate-200/70 pt-3 text-xs leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-400">
          {current.footerNote}
        </p>
      </div>
    </div>
  );
}
