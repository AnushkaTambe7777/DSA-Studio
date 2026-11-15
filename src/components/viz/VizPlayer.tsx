import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { formatArrayInput, parseArrayInput, randomArray, randomSortedArray } from '../../lib/viz/helpers';
import type { VizStep } from '../../lib/viz/types';
import { usePlayback } from '../../hooks/usePlayback';
import ArrayCanvas from './ArrayCanvas';
import DetailedVizOverlay from './DetailedVizOverlay';
import Transport from './Transport';

const accentText = {
  blue: 'text-neon-blue',
  green: 'text-neon-green',
  orange: 'text-neon-orange',
} as const;

const legendItems = [
  { label: 'Compare', className: 'border-neon-blue/70 bg-neon-blue/10' },
  { label: 'Swap / Pivot', className: 'border-neon-orange bg-neon-orange/15' },
  { label: 'Sorted / Found', className: 'border-neon-green/60 bg-neon-green/10' },
  { label: 'Discarded', className: 'border-white/10 bg-dark-900/40 opacity-40' },
];

interface VizPlayerProps {
  title: string;
  description?: string;
  buildSteps: (array: number[], target: number) => VizStep[];
  initialArray: number[];
  initialTarget?: number;
  targetLabel?: string;
  showTarget?: boolean;
  sortInput?: boolean;
  randomizeTarget?: boolean;
  accent?: keyof typeof accentText;
  note?: string;
}

const VizPlayer: React.FC<VizPlayerProps> = ({
  title,
  description,
  buildSteps,
  initialArray,
  initialTarget = 0,
  targetLabel = 'Target',
  showTarget = false,
  sortInput = false,
  randomizeTarget = false,
  accent = 'blue',
  note,
}) => {
  const [array, setArray] = useState<number[]>(initialArray);
  const [target, setTarget] = useState<number>(initialTarget);
  const [draftArray, setDraftArray] = useState<string>(formatArrayInput(initialArray));
  const [draftTarget, setDraftTarget] = useState<string>(String(initialTarget));
  const [speed, setSpeed] = useState(3);
  const [detailOpen, setDetailOpen] = useState(false);

  const preparedArray = useMemo(
    () => (sortInput ? [...array].sort((left, right) => left - right) : array),
    [array, sortInput],
  );

  const steps = useMemo(() => {
    try {
      const built = buildSteps(preparedArray, target);
      return built.length > 0
        ? built
        : [{ array: preparedArray, states: [], message: 'No steps available.' } satisfies VizStep];
    } catch {
      return [
        {
          array: preparedArray,
          states: [],
          message: 'Could not build steps for this input. Check the array values.',
        } satisfies VizStep,
      ];
    }
  }, [buildSteps, preparedArray, target]);

  const playback = usePlayback(steps.length, speed);
  const step = steps[playback.index] ?? steps[steps.length - 1];

  const applyCustom = () => {
    const parsed = parseArrayInput(draftArray, array);
    const nextArray = sortInput ? [...parsed].sort((left, right) => left - right) : parsed;
    setArray(nextArray);
    setDraftArray(formatArrayInput(nextArray));
    if (showTarget) {
      const parsedTarget = Number(draftTarget);
      if (Number.isFinite(parsedTarget)) setTarget(Math.trunc(parsedTarget));
    }
    playback.reset();
  };

  const randomize = () => {
    const nextArray = sortInput ? randomSortedArray(9, 5, 99) : randomArray(9, 5, 99);
    setArray(nextArray);
    setDraftArray(formatArrayInput(nextArray));
    if (showTarget && randomizeTarget) {
      const picked = nextArray[Math.floor(Math.random() * nextArray.length)];
      setTarget(picked);
      setDraftTarget(String(picked));
    }
    playback.reset();
  };

  const openDetailed = () => {
    playback.pause();
    setDetailOpen(true);
  };

  return (
    <section className="panel rounded-3xl p-4 lg:p-5">
      <div className="flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className={`text-xs font-semibold uppercase tracking-[0.3em] ${accentText[accent]}`}>
            Live Visualization
          </p>
          <h3 className="mt-1 text-xl font-semibold text-white">{title}</h3>
          {description && (
            <p className="viz-description subtle-text mt-1 max-w-3xl text-xs leading-5 line-clamp-2">{description}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {showTarget && (
            <div className="panel-muted rounded-2xl px-3 py-2">
              <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500">{targetLabel}</p>
              <p className="mt-0.5 font-mono text-lg font-semibold text-neon-orange">{target}</p>
            </div>
          )}
          <button
            type="button"
            onClick={openDetailed}
            className="control-button flex items-center gap-2 rounded-2xl border-neon-blue/35 px-4 py-2.5 text-sm font-semibold text-white"
            aria-label={`Visualize ${title} in detail`}
          >
            <Maximize2 size={16} className="text-neon-blue" />
            Visualize in Detail
          </button>
        </div>
      </div>

      <div className="mt-3 grid gap-3 rounded-2xl border border-white/8 bg-dark-950/40 p-3 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="text-xs uppercase tracking-[0.18em] text-slate-500" htmlFor={`${title}-array`}>
            Array
          </label>
          <input
            id={`${title}-array`}
            value={draftArray}
            onChange={(event) => setDraftArray(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') applyCustom();
            }}
            spellCheck={false}
            className="min-w-0 flex-1 rounded-xl border border-white/10 bg-dark-950/70 px-3 py-2 font-mono text-sm text-slate-100 outline-none transition-colors focus:border-neon-blue/50"
            aria-label="Custom input array"
          />
          {showTarget && (
            <>
              <label className="text-xs uppercase tracking-[0.18em] text-slate-500" htmlFor={`${title}-target`}>
                {targetLabel}
              </label>
              <input
                id={`${title}-target`}
                value={draftTarget}
                onChange={(event) => setDraftTarget(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') applyCustom();
                }}
                inputMode="numeric"
                className="w-24 rounded-xl border border-white/10 bg-dark-950/70 px-3 py-2 font-mono text-sm text-slate-100 outline-none transition-colors focus:border-neon-orange/50"
                aria-label={targetLabel}
              />
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button type="button" onClick={applyCustom} className="control-button rounded-xl px-4 py-2 text-sm text-white">
            Apply
          </button>
          <button type="button" onClick={randomize} className="control-button rounded-xl px-4 py-2 text-sm text-white">
            ⟳ Random
          </button>
        </div>
      </div>

      {(note || sortInput) && (
        <p className="viz-note mt-1.5 text-[11px] leading-4 text-slate-500 line-clamp-2">
          {sortInput ? 'Input is sorted automatically because this algorithm requires sorted data. ' : ''}
          {note}
        </p>
      )}

      <div className="mt-3 rounded-2xl border border-white/8 bg-dark-900/50 p-3" aria-live="polite">
        <div className="flex flex-wrap items-center gap-2">
          {(step.comparisons ?? 0) > 0 && (
            <span className="rounded-full border border-neon-blue/25 bg-neon-blue/10 px-3 py-1 text-xs font-medium text-neon-blue">
              Comparisons: {step.comparisons}
            </span>
          )}
          {(step.swaps ?? 0) > 0 && (
            <span className="rounded-full border border-neon-orange/25 bg-neon-orange/10 px-3 py-1 text-xs font-medium text-neon-orange">
              Moves / swaps: {step.swaps}
            </span>
          )}
          {step.found === true && (
            <span className="rounded-full border border-neon-green/30 bg-neon-green/10 px-3 py-1 text-xs font-medium text-neon-green">
              Target found
            </span>
          )}
          {step.found === false && (
            <span className="rounded-full border border-red-400/30 bg-red-400/10 px-3 py-1 text-xs font-medium text-red-300">
              Not found
            </span>
          )}
          {step.done === true && (
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
              Complete
            </span>
          )}
        </div>

        <motion.p
          key={playback.index}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
          className="mt-2 text-xs leading-5 text-slate-200"
        >
          {step.message}
        </motion.p>

        {step.stats && step.stats.length > 0 && (
          <div className="mt-1.5 flex flex-wrap gap-2">
            {step.stats.map((item) => (
              <span key={item.label} className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-slate-300">
                {item.label}: <span className="font-mono text-neon-green">{item.value}</span>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-3">
        <ArrayCanvas
          array={step.array ?? []}
          states={step.states}
          pointers={step.pointers}
          aux={step.aux}
        />
      </div>

      <div className="viz-legend mt-3 flex flex-wrap gap-3 border-t border-white/8 pt-3">
        {legendItems.map((item) => (
          <span key={item.label} className="flex items-center gap-2 text-[10px] text-slate-400">
            <span className={`h-3 w-3 rounded-sm border ${item.className}`} />
            {item.label}
          </span>
        ))}
      </div>

      <div className="mt-3">
        <Transport
          index={playback.index}
          total={steps.length}
          playing={playback.playing}
          speed={speed}
          onTogglePlay={playback.toggle}
          onNext={playback.next}
          onPrevious={playback.previous}
          onReset={playback.reset}
          onSpeedChange={setSpeed}
        />
      </div>

      {detailOpen && (
        <DetailedVizOverlay
          title={title}
          description={description}
          steps={steps}
          startIndex={playback.index}
          speed={speed}
          accent={accent}
          targetLabel={targetLabel}
          note={note}
          onSpeedChange={setSpeed}
          onClose={() => setDetailOpen(false)}
        />
      )}
    </section>
  );
};

export default VizPlayer;
