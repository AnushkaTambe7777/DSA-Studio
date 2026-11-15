import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { formatArrayInput, parseArrayInput, randomArray } from '../../lib/viz/helpers';
import type { VizStep } from '../../lib/viz/types';
import { usePlayback } from '../../hooks/usePlayback';
import LinkedListChain from './LinkedListChain';
import DetailedLinkedListOverlay from './DetailedLinkedListOverlay';
import Transport from './Transport';

const accentText = {
  blue: 'text-neon-blue',
  green: 'text-neon-green',
  orange: 'text-neon-orange',
} as const;

const legendItems = [
  { label: 'Active / compare', className: 'border-neon-blue/70 bg-neon-blue/10' },
  { label: 'Reversed / new / key', className: 'border-neon-orange bg-neon-orange/15' },
  { label: 'Found / merged', className: 'border-neon-green/60 bg-neon-green/10' },
  { label: 'Visited', className: 'border-white/10 bg-white/5' },
];

export interface LinkedListVizOptions {
  target: number;
  value: number;
  position: number;
}

interface LinkedListVizPlayerProps {
  title: string;
  description?: string;
  note?: string;
  accent?: keyof typeof accentText;
  initialValues?: number[];
  inputs?: Array<'target' | 'value' | 'position'>;
  initialTarget?: number;
  initialValue?: number;
  initialPosition?: number;
  valueLabel?: string;
  positionLabel?: string;
  buildSteps: (values: number[], options: LinkedListVizOptions) => VizStep[];
}

const LinkedListVizPlayer: React.FC<LinkedListVizPlayerProps> = ({
  title,
  description,
  note,
  accent = 'blue',
  initialValues = [10, 20, 30, 40],
  inputs = [],
  initialTarget = 20,
  initialValue = 25,
  initialPosition = 2,
  valueLabel = 'Value',
  positionLabel = 'Position',
  buildSteps,
}) => {
  const [values, setValues] = useState<number[]>(initialValues);
  const [target, setTarget] = useState<number>(initialTarget);
  const [value, setValue] = useState<number>(initialValue);
  const [position, setPosition] = useState<number>(initialPosition);
  const [draftList, setDraftList] = useState<string>(formatArrayInput(initialValues));
  const [draftTarget, setDraftTarget] = useState<string>(String(initialTarget));
  const [draftValue, setDraftValue] = useState<string>(String(initialValue));
  const [draftPosition, setDraftPosition] = useState<string>(String(initialPosition));
  const [speed, setSpeed] = useState(3);
  const [detailOpen, setDetailOpen] = useState(false);

  const steps = useMemo(() => {
    try {
      const built = buildSteps(values, { target, value, position });
      return built.length > 0
        ? built
        : [{ nodes: [], listType: 'singly' as const, message: 'No steps available.' }];
    } catch {
      return [
        {
          nodes: [],
          listType: 'singly' as const,
          message: 'Could not build steps for this input. Check the list values.',
        },
      ];
    }
  }, [buildSteps, values, target, value, position]);

  const playback = usePlayback(steps.length, speed);
  const step = steps[playback.index] ?? steps[steps.length - 1];
  const nodes = step.nodes ?? [];
  const listType = step.listType ?? 'singly';

  const applyCustom = () => {
    const parsed = parseArrayInput(draftList, values);
    const nextTarget = Number(draftTarget);
    const nextValue = Number(draftValue);
    const nextPosition = Number(draftPosition);

    setValues(parsed);
    setDraftList(formatArrayInput(parsed));
    if (inputs.includes('target') && Number.isFinite(nextTarget)) setTarget(Math.trunc(nextTarget));
    if (inputs.includes('value') && Number.isFinite(nextValue)) setValue(Math.trunc(nextValue));
    if (inputs.includes('position') && Number.isFinite(nextPosition)) {
      setPosition(Math.max(0, Math.trunc(nextPosition)));
    }
    playback.reset();
  };

  const randomize = () => {
    const nextValues = randomArray(6, 5, 99);
    setValues(nextValues);
    setDraftList(formatArrayInput(nextValues));
    if (inputs.includes('position')) {
      const nextPosition = Math.floor(Math.random() * (nextValues.length + 1));
      setPosition(nextPosition);
      setDraftPosition(String(nextPosition));
    }
    if (inputs.includes('value')) {
      const nextValue = Math.floor(Math.random() * 90) + 5;
      setValue(nextValue);
      setDraftValue(String(nextValue));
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
          {inputs.includes('target') && (
            <div className="panel-muted rounded-2xl px-3 py-2">
              <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500">Target</p>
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
          <label className="text-xs uppercase tracking-[0.18em] text-slate-500" htmlFor={`${title}-list`}>
            List
          </label>
          <input
            id={`${title}-list`}
            value={draftList}
            onChange={(event) => setDraftList(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') applyCustom();
            }}
            spellCheck={false}
            className="min-w-0 flex-1 rounded-xl border border-white/10 bg-dark-950/70 px-3 py-2 font-mono text-sm text-slate-100 outline-none transition-colors focus:border-neon-blue/50"
            aria-label="Custom linked list values"
          />
          {inputs.includes('target') && (
            <>
              <label className="text-xs uppercase tracking-[0.18em] text-slate-500" htmlFor={`${title}-target`}>
                Target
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
                aria-label="Target value"
              />
            </>
          )}
          {inputs.includes('value') && (
            <>
              <label className="text-xs uppercase tracking-[0.18em] text-slate-500" htmlFor={`${title}-value`}>
                {valueLabel}
              </label>
              <input
                id={`${title}-value`}
                value={draftValue}
                onChange={(event) => setDraftValue(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') applyCustom();
                }}
                inputMode="numeric"
                className="w-24 rounded-xl border border-white/10 bg-dark-950/70 px-3 py-2 font-mono text-sm text-slate-100 outline-none transition-colors focus:border-neon-green/50"
                aria-label={valueLabel}
              />
            </>
          )}
          {inputs.includes('position') && (
            <>
              <label className="text-xs uppercase tracking-[0.18em] text-slate-500" htmlFor={`${title}-position`}>
                {positionLabel}
              </label>
              <input
                id={`${title}-position`}
                value={draftPosition}
                onChange={(event) => setDraftPosition(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') applyCustom();
                }}
                inputMode="numeric"
                className="w-24 rounded-xl border border-white/10 bg-dark-950/70 px-3 py-2 font-mono text-sm text-slate-100 outline-none transition-colors focus:border-neon-blue/50"
                aria-label={positionLabel}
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

      {note && (
        <p className="viz-note mt-1.5 text-[11px] leading-4 text-slate-500 line-clamp-2">{note}</p>
      )}

      <div className="mt-3 rounded-2xl border border-white/8 bg-dark-900/50 p-3" aria-live="polite">
        <div className="flex flex-wrap items-center gap-2">
          {(step.comparisons ?? 0) > 0 && (
            <span className="rounded-full border border-neon-blue/25 bg-neon-blue/10 px-3 py-1 text-xs font-medium text-neon-blue">
              Comparisons: {step.comparisons}
            </span>
          )}
          {step.found === true && (
            <span className="rounded-full border border-neon-green/30 bg-neon-green/10 px-3 py-1 text-xs font-medium text-neon-green">
              Found / complete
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

      <div className="mt-3 rounded-2xl border border-white/8 bg-dark-900/50 p-3">
        <LinkedListChain nodes={nodes} listType={listType} showAddresses />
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
        <DetailedLinkedListOverlay
          title={title}
          description={description}
          steps={steps}
          startIndex={playback.index}
          speed={speed}
          accent={accent}
          note={note}
          onSpeedChange={setSpeed}
          onClose={() => setDetailOpen(false)}
        />
      )}
    </section>
  );
};

export default LinkedListVizPlayer;
