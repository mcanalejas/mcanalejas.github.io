import { useEffect, useRef, useState } from 'react';
import { Pickaxe, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import type { OffDutyContent } from '../data/profile';

interface OffDutyProps {
  offDuty: OffDutyContent;
}

function PixelOreBlock({ hits }: { hits: number }) {
  const crackOpacity = hits === 0 ? 0 : hits === 1 ? 0.45 : 0.9;
  return (
    <svg
      viewBox="0 0 32 32"
      className="h-10 w-10 shrink-0 rounded-lg shadow-sm"
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="4" fill="#334155" />
      <rect x="2" y="2" width="28" height="28" rx="3" fill="#475569" />
      <rect x="6" y="7" width="5" height="5" fill="#38bdf8" />
      <rect x="19" y="6" width="4" height="4" fill="#38bdf8" />
      <rect x="12" y="15" width="6" height="5" fill="#0ea5e9" />
      <rect x="21" y="18" width="5" height="5" fill="#38bdf8" />
      <rect x="6" y="21" width="4" height="4" fill="#7dd3fc" />
      {hits > 0 && (
        <path
          d="M8 6 L14 13 L11 19 L18 25 M23 9 L17 16 L24 22"
          stroke="#0f172a"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeOpacity={crackOpacity}
          fill="none"
        />
      )}
    </svg>
  );
}

export function OffDuty({ offDuty }: OffDutyProps) {
  const [hits, setHits] = useState(0);
  const [snapState, setSnapState] = useState<'idle' | 'snapped' | 'restored'>('idle');
  const [padelMode, setPadelMode] = useState<'weekday' | 'weekend'>('weekend');
  const snapTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (snapTimerRef.current !== null) {
        window.clearTimeout(snapTimerRef.current);
      }
    };
  }, []);

  const isMined = hits >= 3;

  const handleMine = () => {
    if (isMined) {
      setHits(0);
    } else {
      setHits((prev) => prev + 1);
    }
  };

  const handleSnap = () => {
    if (snapTimerRef.current !== null) {
      window.clearTimeout(snapTimerRef.current);
    }
    setSnapState('snapped');
    snapTimerRef.current = window.setTimeout(() => {
      setSnapState('restored');
    }, 1600);
  };

  return (
    <section
      id="off-duty"
      className="scroll-mt-20 border-t border-slate-200/80 bg-slate-100/50 py-16 sm:py-24 dark:border-white/10 dark:bg-slate-950/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
            {offDuty.eyebrow}
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
            {offDuty.title}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">{offDuty.subtitle}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Minecraft Card */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition hover:border-emerald-500/40 dark:border-white/10 dark:bg-slate-900/60 dark:hover:border-emerald-400/30">
            <div>
              <span className="inline-block rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                {offDuty.minecraft.badge}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-950 dark:text-white">
                {offDuty.minecraft.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {offDuty.minecraft.description}
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-white/10 dark:bg-slate-950/60">
              <div className="flex items-center gap-3">
                {!isMined ? (
                  <PixelOreBlock hits={hits} />
                ) : (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/15 text-lg">
                    💎
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="font-mono text-xs font-medium text-slate-800 dark:text-slate-200">
                    {isMined
                      ? offDuty.minecraft.mined
                      : hits === 0
                        ? offDuty.minecraft.prompt
                        : offDuty.minecraft.hitsLeft(3 - hits)}
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-sky-500 transition-all duration-150"
                      style={{ width: `${Math.min(hits, 3) * 33.34}%` }}
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleMine}
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300/80 bg-white px-3 py-1.5 font-mono text-xs font-medium text-slate-700 transition hover:border-sky-500/50 hover:text-sky-600 active:scale-[0.98] dark:border-white/10 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
              >
                {isMined ? (
                  <>
                    <RotateCcw className="h-3.5 w-3.5" />
                    {offDuty.minecraft.reset}
                  </>
                ) : (
                  <>
                    <Pickaxe className="h-3.5 w-3.5" />
                    {offDuty.minecraft.prompt}
                  </>
                )}
              </button>
            </div>
          </article>

          {/* Marvel Card */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition hover:border-rose-500/40 dark:border-white/10 dark:bg-slate-900/60 dark:hover:border-rose-400/30">
            <div
              className={`transition-all duration-500 ${
                snapState === 'snapped' ? 'scale-[0.98] opacity-25 blur-[2px]' : 'opacity-100'
              }`}
            >
              <span className="inline-block rounded-full border border-rose-500/25 bg-rose-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-rose-700 dark:text-rose-300">
                {offDuty.marvel.badge}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-950 dark:text-white">
                {offDuty.marvel.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {offDuty.marvel.description}
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-white/10 dark:bg-slate-950/60">
              <div className="min-h-[20px] font-mono text-xs text-slate-600 dark:text-slate-300">
                {snapState === 'snapped' && offDuty.marvel.snappedText}
                {snapState === 'restored' && (
                  <span className="text-sky-700 dark:text-sky-400">
                    “{offDuty.marvel.restoredText}”
                  </span>
                )}
                {snapState === 'idle' && (
                  <span className="text-slate-500 dark:text-slate-400">
                    MCU · Star Wars · Comics
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={handleSnap}
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300/80 bg-white px-3 py-1.5 font-mono text-xs font-medium text-slate-700 transition hover:border-rose-500/50 hover:text-rose-600 active:scale-[0.98] dark:border-white/10 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-rose-400/50 dark:hover:text-rose-300"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {offDuty.marvel.snapButton}
              </button>
            </div>
          </article>

          {/* Padel Card */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition hover:border-amber-500/40 dark:border-white/10 dark:bg-slate-900/60 dark:hover:border-amber-400/30">
            <div>
              <span className="inline-block rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-700 dark:text-amber-300">
                {offDuty.padel.badge}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-950 dark:text-white">
                {offDuty.padel.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {offDuty.padel.description}
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-white/10 dark:bg-slate-950/60">
              <div className="flex items-center gap-2 font-mono text-xs font-medium text-slate-800 dark:text-slate-200">
                <Trophy className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                <span>
                  {padelMode === 'weekend'
                    ? offDuty.padel.weekendStatus
                    : offDuty.padel.weekdayStatus}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setPadelMode('weekday')}
                  aria-pressed={padelMode === 'weekday'}
                  className={`rounded-lg px-2.5 py-1.5 font-mono text-xs transition ${
                    padelMode === 'weekday'
                      ? 'bg-sky-500/15 font-medium text-sky-700 ring-1 ring-sky-500/30 dark:text-sky-300'
                      : 'border border-slate-200 bg-white text-slate-600 hover:text-slate-900 dark:border-white/10 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {offDuty.padel.weekdayLabel}
                </button>
                <button
                  type="button"
                  onClick={() => setPadelMode('weekend')}
                  aria-pressed={padelMode === 'weekend'}
                  className={`rounded-lg px-2.5 py-1.5 font-mono text-xs transition ${
                    padelMode === 'weekend'
                      ? 'bg-amber-500/15 font-medium text-amber-700 ring-1 ring-amber-500/30 dark:text-amber-300'
                      : 'border border-slate-200 bg-white text-slate-600 hover:text-slate-900 dark:border-white/10 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {offDuty.padel.weekendLabel}
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
