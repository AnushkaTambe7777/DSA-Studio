import React, { useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { Gauge, Pause, Play, RotateCcw, SkipBack, SkipForward, Target, X } from 'lucide-react';
import { usePlayback } from '../../hooks/usePlayback';
import type { VizStat, VizStep } from '../../lib/viz/types';
import IterationArray from './IterationArray';

const accentText = {
  blue: 'text-neon-blue',
  green: 'text-neon-green',
  orange: 'text-neon-orange',
} as const;

type Tone = 'blue' | 'green' | 'orange' | 'red' | 'muted';

type AlgorithmKind =
  | 'linear'
  | 'binary'
  | 'jump'
  | 'interpolation'
  | 'exponential'
  | 'bubble'
  | 'selection'
  | 'insertion'
  | 'merge'
  | 'quick'
  | 'heap'
  | 'shell'
  | 'counting'
  | 'radix'
  | 'bucket'
  | 'two-pointers'
  | 'sliding-window'
  | 'prefix-sum'
  | 'frequency'
  | 'kadane'
  | 'generic';

const toneBadge: Record<Tone, string> = {
  blue: 'border-neon-blue/35 bg-neon-blue/10 text-neon-blue',
  green: 'border-neon-green/35 bg-neon-green/10 text-neon-green',
  orange: 'border-neon-orange/35 bg-neon-orange/10 text-neon-orange',
  red: 'border-red-400/35 bg-red-400/10 text-red-300',
  muted: 'border-white/10 bg-white/5 text-slate-300',
};

const toneChip: Record<Tone, string> = {
  blue: 'border-neon-blue/20 bg-neon-blue/5 text-neon-blue',
  green: 'border-neon-green/20 bg-neon-green/5 text-neon-green',
  orange: 'border-neon-orange/20 bg-neon-orange/5 text-neon-orange',
  red: 'border-red-400/20 bg-red-400/5 text-red-300',
  muted: 'border-white/8 bg-white/[0.03] text-slate-300',
};

const legendItems = [
  { label: 'Compare / active', className: 'border-neon-blue/70 bg-neon-blue/10' },
  { label: 'Swap / key / pivot', className: 'border-neon-orange bg-neon-orange/15' },
  { label: 'Sorted / found', className: 'border-neon-green/60 bg-neon-green/10' },
  { label: 'Discarded', className: 'border-white/10 bg-dark-900/40 opacity-40' },
];

const detectAlgorithm = (title: string): AlgorithmKind => {
  const normalized = title.toLowerCase();

  if (normalized.includes('linear search')) return 'linear';
  if (normalized.includes('binary search')) return 'binary';
  if (normalized.includes('jump search')) return 'jump';
  if (normalized.includes('interpolation search')) return 'interpolation';
  if (normalized.includes('exponential search')) return 'exponential';
  if (normalized.includes('bubble sort')) return 'bubble';
  if (normalized.includes('selection sort')) return 'selection';
  if (normalized.includes('insertion sort')) return 'insertion';
  if (normalized.includes('merge sort')) return 'merge';
  if (normalized.includes('quick sort')) return 'quick';
  if (normalized.includes('heap sort')) return 'heap';
  if (normalized.includes('shell sort')) return 'shell';
  if (normalized.includes('counting sort')) return 'counting';
  if (normalized.includes('radix sort')) return 'radix';
  if (normalized.includes('bucket sort')) return 'bucket';
  if (normalized.includes('two pointers')) return 'two-pointers';
  if (normalized.includes('sliding window')) return 'sliding-window';
  if (normalized.includes('prefix sum')) return 'prefix-sum';
  if (normalized.includes('frequency')) return 'frequency';
  if (normalized.includes('kadane')) return 'kadane';
  return 'generic';
};

const isSearch = (kind: AlgorithmKind) =>
  kind === 'linear' || kind === 'binary' || kind === 'jump' || kind === 'interpolation' || kind === 'exponential';

interface Operation {
  label: string;
  tone: Tone;
}

const classifyOperation = (step: VizStep, previous: VizStep | undefined, kind: AlgorithmKind): Operation => {
  if (step.found === true) return { label: isSearch(kind) ? 'Found' : 'Confirmed', tone: 'green' };
  if (step.found === false) return { label: 'Not found', tone: 'red' };
  if (step.done === true) return { label: 'Complete', tone: 'green' };

  const message = step.message.toLowerCase();
  const comparisons = (step.comparisons ?? 0) - (previous?.comparisons ?? 0);
  const moves = (step.swaps ?? 0) - (previous?.swaps ?? 0);

  if (message.startsWith('start') || message.startsWith("kadane's") || message.startsWith('interpolation search')) {
    return { label: 'Start', tone: 'muted' };
  }

  if (kind === 'merge') {
    if (message.includes('split range')) return { label: 'Divide', tone: 'blue' };
    if (message.startsWith('merge [')) return { label: 'Merge', tone: 'blue' };
    if (message.includes('fully merged')) return { label: 'Merged', tone: 'green' };
    if (message.includes('wrote') || message.includes('copy')) return { label: 'Write', tone: 'orange' };
  }

  if (kind === 'quick') {
    if (message.includes('choose') && message.includes('pivot')) return { label: 'Pivot', tone: 'orange' };
    if (message.includes('place pivot')) return { label: 'Place pivot', tone: 'orange' };
    if (message.includes('single element')) return { label: 'In place', tone: 'green' };
    if (message.includes('swap it into')) return { label: 'Swap', tone: 'orange' };
    if (message.includes('compare')) return { label: 'Compare', tone: 'blue' };
  }

  if (kind === 'heap') {
    if (message.includes('max-heap is ready')) return { label: 'Heap ready', tone: 'green' };
    if (message.includes('move the maximum')) return { label: 'Extract', tone: 'orange' };
    if (message.includes('was larger')) return { label: 'Swap', tone: 'orange' };
  }

  if (kind === 'bucket') {
    if (message.startsWith('create')) return { label: 'Buckets', tone: 'blue' };
    if (message.includes('scattered')) return { label: 'Scattered', tone: 'blue' };
    if (message.includes('is empty')) return { label: 'Empty', tone: 'muted' };
    if (message.includes('sort bucket')) return { label: 'Sort bucket', tone: 'green' };
    if (message.includes('concatenate')) return { label: 'Gather', tone: 'orange' };
    if (message.includes('place') && message.includes('bucket')) return { label: 'Distribute', tone: 'orange' };
  }

  if (kind === 'radix') {
    if (message.includes('count how many')) return { label: 'Count', tone: 'blue' };
    if (message.includes('turn the counts')) return { label: 'Prefix', tone: 'blue' };
    if (message.includes('stable pass')) return { label: 'Pass done', tone: 'green' };
    if (message.includes('read') && message.includes('output index')) return { label: 'Place', tone: 'orange' };
  }

  if (kind === 'counting') {
    if (message.includes('count ')) return { label: 'Count', tone: 'blue' };
    if (message.includes('emit')) return { label: 'Write', tone: 'orange' };
  }

  if (kind === 'shell') {
    if (message.startsWith('gap =')) return { label: 'Gap', tone: 'blue' };
    if (message.includes('take a[')) return { label: 'Key', tone: 'orange' };
    if (message.includes('place key')) return { label: 'Insert', tone: 'orange' };
  }

  if (kind === 'selection') {
    if (message.includes('assume')) return { label: 'Scan start', tone: 'blue' };
    if (message.includes('new minimum')) return { label: 'New min', tone: 'green' };
    if (message.includes('already at index')) return { label: 'No swap', tone: 'muted' };
  }

  if (kind === 'insertion') {
    if (message.includes('pick a[')) return { label: 'Key', tone: 'orange' };
    if (message.includes('insert key')) return { label: 'Insert', tone: 'orange' };
  }

  if (kind === 'bubble') {
    if (message.includes('pass') && message.includes('complete')) return { label: 'Pass done', tone: 'green' };
    if (message.includes('no swaps')) return { label: 'Sorted', tone: 'green' };
    if (message.includes('leave them')) return { label: 'No swap', tone: 'muted' };
  }

  if (kind === 'linear') {
    if (message.includes('compare')) return { label: 'Compare', tone: 'blue' };
  }

  if (kind === 'binary' || kind === 'interpolation' || kind === 'exponential') {
    if (message.includes('estimate pos')) return { label: 'Estimate', tone: 'blue' };
    if (message.includes('crossed') || message.includes('outside') || message.includes('not present')) {
      return { label: 'Eliminate', tone: 'muted' };
    }
    if (message.includes('double the bound')) return { label: 'Double', tone: 'blue' };
    if (message.includes('binary search inside')) return { label: 'Compare', tone: 'blue' };
    if (message.includes('mid =')) return { label: 'Compare', tone: 'blue' };
    if (
      message.includes('move low') ||
      message.includes('move high') ||
      message.includes('too small') ||
      message.includes('too large') ||
      message.includes('run binary search')
    ) {
      return { label: 'Narrow', tone: 'blue' };
    }
  }

  if (kind === 'jump') {
    if (message.includes('jump to index')) return { label: 'Jump', tone: 'blue' };
    if (message.includes('target must lie')) return { label: 'Scan range', tone: 'blue' };
    if (message.includes('block ended')) return { label: 'Eliminate', tone: 'muted' };
  }

  if (kind === 'two-pointers') {
    if (message.includes('sum equals')) return { label: 'Match', tone: 'green' };
    if (message.includes('too small') || message.includes('too large')) return { label: 'Move', tone: 'blue' };
    if (message.includes('pointers met')) return { label: 'No pair', tone: 'red' };
  }

  if (kind === 'sliding-window' && message.includes('slide right')) return { label: 'Slide', tone: 'blue' };
  if (kind === 'prefix-sum' && message.includes('prefix[')) return { label: 'Prefix', tone: 'blue' };
  if (kind === 'frequency' && message.includes('read a[')) return { label: 'Count', tone: 'blue' };
  if (kind === 'kadane') {
    if (message.includes('larger than extending')) return { label: 'Restart', tone: 'orange' };
    if (message.includes('extending gives')) return { label: 'Extend', tone: 'blue' };
    if (message.includes('new best sum')) return { label: 'Best', tone: 'green' };
  }

  if (message.includes('swap')) return { label: 'Swap', tone: 'orange' };
  if (message.includes('shift')) return { label: 'Shift', tone: 'orange' };
  if (message.includes('insert')) return { label: 'Insert', tone: 'orange' };
  if (message.includes('pivot')) return { label: 'Pivot', tone: 'orange' };
  if (message.includes('compare') || message.includes('probe')) return { label: 'Compare', tone: 'blue' };
  if (moves > 0) return { label: 'Write', tone: 'orange' };
  if (comparisons > 0) return { label: 'Compare', tone: 'blue' };
  return { label: 'State', tone: 'muted' };
};

const getDashboardVariables = (step: VizStep): VizStat[] => {
  const variables: VizStat[] = [];
  const seen = new Set<string>();
  const add = (label: string, value: string | number) => {
    if (seen.has(label)) return;
    seen.add(label);
    variables.push({ label, value });
  };

  (step.stats ?? []).forEach((item) => add(item.label, item.value));
  (step.pointers ?? []).forEach((pointer) => add(pointer.label, pointer.index));

  return variables;
};

const getRowSignals = (step: VizStep): VizStat[] => {
  const signals: VizStat[] = [];
  const seen = new Set<string>();
  const add = (item: VizStat) => {
    if (seen.has(item.label)) return;
    seen.add(item.label);
    signals.push(item);
  };

  (step.stats ?? []).forEach(add);
  if (step.target !== undefined) add({ label: 'target', value: step.target });

  return signals.slice(0, 8);
};

const signalTone = (label: string): Tone => {
  const normalized = label.toLowerCase();
  if (/(pivot|key|swap|value|write|output|bucket|place|digit|wrote)/.test(normalized)) return 'orange';
  if (/(min|found|sorted|merged|stable|complete|inserted)/.test(normalized)) return 'green';
  if (/(low|high|mid|index|scan|j|i|root|child|gap|range|bound|start|size)/.test(normalized)) return 'blue';
  return 'muted';
};

interface DetailedVizOverlayProps {
  title: string;
  description?: string;
  steps: VizStep[];
  startIndex: number;
  speed: number;
  accent?: keyof typeof accentText;
  targetLabel?: string;
  note?: string;
  onSpeedChange: (speed: number) => void;
  onClose: () => void;
}

const DetailedVizOverlay: React.FC<DetailedVizOverlayProps> = ({
  title,
  description,
  steps,
  startIndex,
  speed,
  accent = 'blue',
  targetLabel = 'Target',
  note,
  onSpeedChange,
  onClose,
}) => {
  const playback = usePlayback(steps.length, speed);
  const dialogRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const activeRowRef = useRef<HTMLElement | null>(null);
  const algorithm = useMemo(() => detectAlgorithm(title), [title]);
  const safeStart = Math.max(0, Math.min(startIndex, Math.max(0, steps.length - 1)));
  const step = steps[playback.index] ?? steps[0];
  const previousStep = playback.index > 0 ? steps[playback.index - 1] : undefined;
  const initialArray = steps[0]?.array ?? [];
  const visibleSteps = steps.slice(0, playback.index + 1);
  const variables = useMemo(() => (step ? getDashboardVariables(step) : []), [step]);
  const operation = useMemo(
    () => (step ? classifyOperation(step, previousStep, algorithm) : { label: 'State', tone: 'muted' as Tone }),
    [algorithm, previousStep, step],
  );

  useEffect(() => {
    playback.goTo(safeStart);
  }, [playback.goTo, safeStart]);

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialogRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
      if ((event.key === ' ' || event.key === 'Enter') && target?.closest('button, a')) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        event.stopPropagation();
        playback.next();
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        event.stopPropagation();
        playback.previous();
        return;
      }
      if (event.key === ' ') {
        event.preventDefault();
        event.stopPropagation();
        playback.toggle();
      }
    };

    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [onClose, playback.next, playback.previous, playback.toggle]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const row = activeRowRef.current;
    if (!canvas || !row) return;

    const frame = window.requestAnimationFrame(() => {
      const canvasRect = canvas.getBoundingClientRect();
      const rowRect = row.getBoundingClientRect();
      const topPadding = 16;
      const bottomPadding = 20;
      if (rowRect.top < canvasRect.top + topPadding || rowRect.bottom > canvasRect.bottom - bottomPadding) {
        const target = Math.max(
          0,
          canvas.scrollTop + rowRect.top - canvasRect.top - Math.max(16, (canvas.clientHeight - rowRect.height) / 2),
        );
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const instant = playback.playing || reducedMotion || Math.abs(target - canvas.scrollTop) > canvas.clientHeight;
        canvas.scrollTo({ top: target, behavior: instant ? 'auto' : 'smooth' });
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [playback.index, playback.playing]);

  if (!step) return null;

  const progress = steps.length > 1 ? ((playback.index + 1) / steps.length) * 100 : 100;

  return createPortal(
    <div
      ref={dialogRef}
      tabIndex={-1}
      className="viz-detail-overlay fixed inset-0 z-[120] flex flex-col overflow-hidden text-slate-100 outline-none"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} detailed dry run`}
    >
      <p className="sr-only" aria-live="polite">
        Iteration {playback.index + 1} of {steps.length}. {step.message}
      </p>

      <div className="viz-detail-grid flex h-full min-h-0 flex-col">
        <header className="relative z-20 shrink-0 border-b border-white/10 bg-dark-950/90 backdrop-blur-xl">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-3 py-2 lg:px-5">
            <div className="flex min-w-0 items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="control-button flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-200"
                aria-label="Close detailed visualizer"
                title="Back to lesson"
              >
                <X size={17} />
              </button>
              <div className="min-w-0">
                <p className={`text-[9px] font-semibold uppercase tracking-[0.28em] ${accentText[accent]}`}>
                  Detailed dry run
                </p>
                <h2 className="truncate text-base font-semibold text-white sm:text-lg" title={description}>
                  {title}
                </h2>
                {description && (
                  <p className="hidden max-w-[26rem] truncate text-[10px] leading-4 text-slate-500 2xl:block">
                    {description}
                  </p>
                )}
              </div>
            </div>

            <div className="hidden h-9 w-px bg-white/10 xl:block" />

            <div className="flex w-full min-w-0 flex-wrap items-center gap-2 xl:w-auto xl:flex-1 lg:gap-3">
              <section className="w-full min-w-0 sm:w-auto sm:flex-1" aria-label="Input array">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-500">Input array</p>
                <div className="viz-chip-scroll mt-1 flex flex-wrap gap-1 pb-0.5 sm:flex-nowrap sm:overflow-x-auto">
                  {initialArray.length > 0 ? (
                    initialArray.map((value, index) => (
                      <span
                        key={index}
                        className="shrink-0 rounded-md border border-white/8 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-300"
                        title={`index ${index}`}
                      >
                        {value}
                      </span>
                    ))
                  ) : (
                    <span className="text-[10px] text-slate-500">empty</span>
                  )}
                </div>
              </section>

              <section className="w-full min-w-0 sm:w-auto sm:flex-[1.35]" aria-label="Live variables">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-neon-green">Live variables</p>
                <div className="viz-chip-scroll mt-1 flex flex-wrap gap-1 pb-0.5 md:gap-0.5">
                  {variables.length > 0 ? (
                    variables.map((item) => (
                      <span
                        key={item.label}
                        className={`inline-flex max-w-[190px] shrink-0 items-center gap-1 rounded-md border px-1.5 py-0.5 text-[10px] md:px-1 ${toneChip.muted}`}
                        title={`${item.label}: ${item.value}`}
                      >
                        <span className="uppercase tracking-[0.1em] text-slate-500">{item.label}</span>
                        <span className="truncate font-mono font-semibold text-slate-100">{item.value}</span>
                      </span>
                    ))
                  ) : (
                    <span className="text-[10px] text-slate-500">No tracked variables in this step.</span>
                  )}
                </div>
              </section>

              {step.target !== undefined && (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-neon-orange/30 bg-neon-orange/10 px-2.5 py-1 text-[10px] text-neon-orange">
                  <Target size={12} />
                  {targetLabel}: <span className="font-mono font-semibold">{step.target}</span>
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={`rounded-full border px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] ${
                  playback.playing
                    ? toneBadge.green
                    : playback.atEnd
                      ? toneBadge.orange
                      : toneBadge.muted
                }`}
              >
                {playback.playing ? 'Playing' : playback.atEnd ? 'Finished' : 'Paused'}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-slate-300">
                Step <span className="font-semibold text-white">{playback.index + 1}</span> / {steps.length}
              </span>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={playback.reset}
                  disabled={playback.index === 0 && !playback.playing}
                  className="control-button flex h-8 w-8 items-center justify-center rounded-lg text-slate-200"
                  aria-label="Reset visualization"
                  title="Restart"
                >
                  <RotateCcw size={14} />
                </button>
                <button
                  type="button"
                  onClick={playback.previous}
                  disabled={playback.index === 0}
                  className="control-button flex h-8 w-8 items-center justify-center rounded-lg text-slate-200"
                  aria-label="Previous step"
                  title="Previous step"
                >
                  <SkipBack size={14} />
                </button>
                <button
                  type="button"
                  onClick={playback.toggle}
                  disabled={steps.length <= 1}
                  className={`control-button flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold ${
                    playback.playing ? 'border-neon-green/40 text-neon-green' : 'text-white'
                  }`}
                  aria-label={playback.playing ? 'Pause visualization' : 'Play visualization'}
                >
                  {playback.playing ? <Pause size={14} /> : <Play size={14} />}
                  <span className="hidden sm:inline">{playback.playing ? 'Pause' : 'Play'}</span>
                </button>
                <button
                  type="button"
                  onClick={playback.next}
                  disabled={playback.index >= steps.length - 1}
                  className="control-button flex h-8 w-8 items-center justify-center rounded-lg text-slate-200"
                  aria-label="Next step"
                  title="Next step"
                >
                  <SkipForward size={14} />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-white/5 px-3 py-1.5 lg:px-5">
            <label className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-slate-500">
              <Gauge size={12} className="text-neon-blue" />
              Speed
              <input
                type="range"
                min={1}
                max={5}
                step={1}
                value={speed}
                onChange={(event) => onSpeedChange(Number(event.target.value))}
                className="h-1.5 w-24 cursor-pointer appearance-none rounded-full bg-white/10 accent-neon-blue"
                aria-label="Animation speed"
              />
              <span className="font-mono text-[10px] text-slate-300">{speed}/5</span>
            </label>
            <span className="hidden text-[9px] uppercase tracking-[0.14em] text-slate-600 md:inline">
              ← previous · → next · space play/pause · esc close
            </span>
            <span className="ml-auto flex items-center gap-1.5 text-[9px] uppercase tracking-[0.14em] text-slate-500">
              <span className={`rounded-full border px-2 py-0.5 ${toneBadge[operation.tone]}`}>{operation.label}</span>
              <span className="hidden sm:inline">current operation</span>
            </span>
          </div>

          <div className="h-1 bg-white/5">
            <motion.div
              className="h-full bg-gradient-to-r from-neon-blue via-neon-green to-neon-orange"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.18 }}
            />
          </div>
        </header>

        <main className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
          <div className="flex shrink-0 flex-wrap items-end justify-between gap-3 border-b border-white/5 bg-dark-950 px-3 py-2 lg:px-5">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-neon-blue">
                Execution timeline
              </p>
              <h3 className="mt-0.5 text-sm font-semibold text-white sm:text-base">Iteration by iteration</h3>
            </div>
            <div className="flex flex-wrap items-center gap-2 rounded-full border border-white/8 bg-dark-950/50 px-2.5 py-1.5">
              {legendItems.map((item) => (
                <span key={item.label} className="flex items-center gap-1.5 text-[9px] text-slate-400">
                  <span className={`h-2.5 w-2.5 rounded-sm border ${item.className}`} />
                  {item.label}
                </span>
              ))}
            </div>
          </div>

          <div
            ref={canvasRef}
            className="viz-timeline-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-3 pt-3 lg:px-5 lg:pb-4 lg:pt-4"
          >
            <div className="mx-auto w-full">
              <div className="space-y-2.5">
                {visibleSteps.map((item, index) => {
                  const isActive = index === visibleSteps.length - 1;
                  const rowOperation = classifyOperation(item, visibleSteps[index - 1], algorithm);
                  const signals = getRowSignals(item);

                  return (
                    <article
                      key={index}
                      ref={isActive ? activeRowRef : undefined}
                      aria-current={isActive ? 'step' : undefined}
                      className={`relative scroll-mt-4 overflow-hidden rounded-2xl border px-3 py-2.5 transition-colors duration-200 sm:px-4 ${
                        isActive
                          ? 'border-neon-blue/45 bg-dark-900/80 shadow-[0_0_0_1px_rgba(56,189,248,0.08),0_18px_50px_rgba(5,8,22,0.5)]'
                          : 'border-white/8 bg-dark-950/55'
                      }`}
                    >
                      {isActive && (
                        <span className="absolute inset-y-0 left-0 w-0.5 bg-gradient-to-b from-neon-blue via-neon-green to-neon-orange" />
                      )}

                      <div className="grid gap-x-4 gap-y-2 lg:grid-cols-[96px_minmax(0,1fr)_minmax(260px,0.42fr)] lg:items-start">
                        <div className="flex items-center justify-between gap-2 lg:flex-col lg:items-start">
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                              Iter
                            </span>
                            <span className={`font-mono text-xl font-semibold ${isActive ? 'text-white' : 'text-slate-300'}`}>
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <span className="text-[9px] text-slate-600">/ {steps.length}</span>
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5 lg:flex-col lg:items-start">
                            <span
                              className={`rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] ${
                                toneBadge[rowOperation.tone]
                              }`}
                            >
                              {rowOperation.label}
                            </span>
                            {isActive && (
                              <span className="rounded-full border border-neon-blue/30 bg-neon-blue/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-neon-blue">
                                Current
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="min-w-0 space-y-1.5">
                          <IterationArray array={item.array ?? []} states={item.states} pointers={item.pointers} />

                          {item.aux && item.aux.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 border-t border-white/5 pt-1.5">
                              {item.aux.map((aux) => (
                                <span
                                  key={aux.label}
                                  className="inline-flex max-w-full items-center gap-1 rounded-md border border-white/8 bg-white/[0.03] px-1.5 py-0.5 text-[9px] text-slate-400"
                                  title={`${aux.label}: ${aux.values.join(', ') || 'empty'}`}
                                >
                                  <span className="uppercase tracking-[0.1em]">{aux.label}</span>
                                  <span className="truncate font-mono text-slate-200">
                                    {aux.values.length > 0 ? `[${aux.values.join(', ')}]` : 'empty'}
                                  </span>
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="min-w-0 border-t border-white/8 pt-2 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
                          <p
                            className={`text-[9px] font-semibold uppercase tracking-[0.2em] ${
                              isActive ? 'text-neon-blue' : 'text-slate-500'
                            }`}
                          >
                            Step explanation
                          </p>
                          <p className={`mt-1 text-xs leading-5 ${isActive ? 'text-slate-100' : 'text-slate-300'}`}>
                            {item.message}
                          </p>

                          {signals.length > 0 && (
                            <div className="mt-1.5 flex flex-wrap gap-1">
                              {signals.map((signal) => (
                                <span
                                  key={signal.label}
                                  className={`rounded border px-1.5 py-0.5 text-[9px] ${toneChip[signalTone(signal.label)]}`}
                                >
                                  <span className="uppercase tracking-[0.1em] opacity-70">{signal.label}</span>{' '}
                                  <span className="font-mono font-semibold">{signal.value}</span>
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {note && (
                <p className="mt-4 border-t border-white/5 pt-2 text-[10px] leading-4 text-slate-500">{note}</p>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>,
    document.body,
  );
};

export default DetailedVizOverlay;
