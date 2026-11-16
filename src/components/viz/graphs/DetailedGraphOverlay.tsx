import React, { useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { Gauge, Pause, Play, RotateCcw, SkipBack, SkipForward, X } from 'lucide-react';
import { usePlayback } from '../../../hooks/usePlayback';
import type { GraphAlgorithmMeta, GraphVizStep } from '../../../lib/viz/graphs/types';
import type { VizStat } from '../../../lib/viz/types';
import GraphCanvas from './GraphCanvas';

const accentText = { blue: 'text-neon-blue', green: 'text-neon-green', orange: 'text-neon-orange' } as const;
type Tone = 'blue' | 'green' | 'orange' | 'red' | 'muted';
const toneBadge: Record<Tone, string> = {
  blue: 'border-neon-blue/35 bg-neon-blue/10 text-neon-blue',
  green: 'border-neon-green/35 bg-neon-green/10 text-neon-green',
  orange: 'border-neon-orange/35 bg-neon-orange/10 text-neon-orange',
  red: 'border-red-400/35 bg-red-400/10 text-red-300',
  muted: 'border-white/10 bg-white/5 text-slate-300',
};

const classify = (step: GraphVizStep): { label: string; tone: Tone } => {
  const op = step.operation.toLowerCase();
  if (step.found === false && step.done) return { label: 'No result', tone: 'red' };
  if (step.found === true && step.done) return { label: 'Result', tone: 'green' };
  if (step.done) return { label: 'Complete', tone: 'green' };
  if (op.includes('cycle') || op.includes('reject') || op.includes('conflict')) return { label: 'Reject', tone: 'red' };
  if (op.includes('relax') || op.includes('candidate') || op.includes('consider') || op.includes('compare')) return { label: 'Relax', tone: 'orange' };
  if (op.includes('discover') || op.includes('visit') || op.includes('process') || op.includes('extract') || op.includes('pop')) return { label: 'Visit', tone: 'blue' };
  if (op.includes('finish') || op.includes('accept') || op.includes('union') || op.includes('update')) return { label: 'Update', tone: 'green' };
  if (op.includes('init') || op.includes('start')) return { label: 'Start', tone: 'muted' };
  return { label: step.operation, tone: 'blue' };
};

const CompactStructures: React.FC<{ step: GraphVizStep }> = ({ step }) => {
  const hasQueue = step.queue.length > 0;
  const hasStack = step.stack.length > 0;
  const hasDistances = Object.keys(step.distances).length > 0 && Object.values(step.distances).some((value) => value !== '∞');
  const hasDsu = Boolean(step.dsu);
  if (!hasQueue && !hasStack && !hasDistances && !hasDsu && !step.matrix && step.components.length === 0) return null;
  return (
    <div className="mt-1.5 space-y-1.5 rounded-lg border border-white/8 bg-white/[0.02] p-2">
      {hasQueue && <StructureRow label="Queue" values={step.queue} tone="blue" />}
      {hasStack && <StructureRow label="Stack" values={step.stack} tone="orange" />}
      {hasDistances && <StructureRow label="Dist" values={Object.entries(step.distances).map(([id, value]) => `${id}:${String(value)}`)} tone="green" />}
      {hasDsu && step.dsu && <StructureRow label="DSU" values={Object.entries(step.dsu.parent).map(([id, parent]) => `${id}→${parent}`)} tone="muted" />}
      {step.components.length > 0 && <StructureRow label="SCC/CC" values={step.components.map((component, index) => `${index + 1}:{${component.join(',')}}`)} tone="blue" />}
      {step.matrix && (
        <div className="overflow-auto">
          <table className="min-w-full border-separate border-spacing-0 text-center font-mono text-[8px]">
            <thead><tr><th className="px-1 text-slate-600">·</th>{step.matrixHeaders?.map((header) => <th key={header} className="px-1 text-slate-500">{header}</th>)}</tr></thead>
            <tbody>
              {step.matrix.map((row, rowIndex) => (
                <tr key={step.matrixHeaders?.[rowIndex] ?? rowIndex}>
                  <th className="px-1 text-slate-500">{step.matrixHeaders?.[rowIndex] ?? rowIndex}</th>
                  {row.map((value, colIndex) => <td key={colIndex} className="border border-white/5 px-1 text-slate-400">{String(value)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const StructureRow: React.FC<{ label: string; values: string[]; tone: Tone }> = ({ label, values, tone }) => (
  <div className="flex flex-wrap items-center gap-1">
    <span className="text-[8px] font-semibold uppercase tracking-[0.12em] text-slate-500">{label}</span>
    {values.length === 0 ? <span className="text-[9px] text-slate-600">empty</span> : values.map((value, index) => (
      <span key={`${value}-${index}`} className={`rounded border px-1 py-0.5 font-mono text-[9px] ${toneBadge[tone]}`}>{value}</span>
    ))}
  </div>
);

interface Props {
  title: string;
  description?: string;
  steps: GraphVizStep[];
  startIndex: number;
  speed: number;
  accent?: keyof typeof accentText;
  note?: string;
  onSpeedChange: (speed: number) => void;
  onClose: () => void;
  inputSummary?: string;
  meta: GraphAlgorithmMeta;
}

const DetailedGraphOverlay: React.FC<Props> = ({
  title,
  steps,
  startIndex,
  speed,
  accent = 'blue',
  note,
  onSpeedChange,
  onClose,
  inputSummary,
  meta,
}) => {
  const playback = usePlayback(steps.length, speed);
  const dialogRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const activeRowRef = useRef<HTMLElement | null>(null);
  const safeStart = Math.max(0, Math.min(startIndex, Math.max(0, steps.length - 1)));
  const step = steps[playback.index] ?? steps[0];
  const visibleSteps = steps.slice(0, playback.index + 1);
  const variables = useMemo(() => step?.stats ?? [], [step]);
  const op = useMemo(() => (step ? classify(step) : { label: 'Step', tone: 'muted' as Tone }), [step]);

  useEffect(() => {
    playback.goTo(safeStart);
  }, [playback.goTo, safeStart]);

  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialogRef.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, []);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('input,textarea,select,[contenteditable="true"]')) return;
      if ((event.key === ' ' || event.key === 'Enter') && target?.closest('button,a')) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        playback.next();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        playback.previous();
      } else if (event.key === ' ') {
        event.preventDefault();
        playback.toggle();
      }
    };
    window.addEventListener('keydown', handler, true);
    return () => window.removeEventListener('keydown', handler, true);
  }, [onClose, playback]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const row = activeRowRef.current;
    if (!canvas || !row) return;
    const frame = requestAnimationFrame(() => {
      const canvasRect = canvas.getBoundingClientRect();
      const rowRect = row.getBoundingClientRect();
      if (rowRect.top < canvasRect.top + 16 || rowRect.bottom > canvasRect.bottom - 20) {
        const target = Math.max(0, canvas.scrollTop + rowRect.top - canvasRect.top - Math.max(16, (canvas.clientHeight - rowRect.height) / 2));
        canvas.scrollTo({ top: target, behavior: playback.playing ? 'auto' : 'smooth' });
      }
    });
    return () => cancelAnimationFrame(frame);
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
      <div className="viz-detail-grid flex h-full min-h-0 flex-col">
        <header className="relative z-20 shrink-0 border-b border-white/10 bg-dark-950/90 backdrop-blur-xl">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-3 py-2 lg:px-5">
            <div className="flex min-w-0 items-center gap-2.5">
              <button type="button" onClick={onClose} className="control-button flex h-9 w-9 items-center justify-center rounded-xl text-slate-200" aria-label="Close">
                <X size={17} />
              </button>
              <div className="min-w-0">
                <p className={`text-[9px] font-semibold uppercase tracking-[0.28em] ${accentText[accent]}`}>Detailed dry run</p>
                <h2 className="truncate text-base font-semibold text-white sm:text-lg">{title}</h2>
              </div>
            </div>
            <div className="flex w-full min-w-0 flex-wrap items-center gap-2 xl:w-auto xl:flex-1 lg:gap-3">
              <section className="min-w-0 sm:flex-1">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-500">Input graph</p>
                <p className="mt-1 truncate font-mono text-[10px] text-slate-300">{inputSummary || '—'}</p>
              </section>
              <section className="min-w-0 sm:flex-[1.35]">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-neon-green">Live variables</p>
                <div className="mt-1 flex flex-wrap gap-1">
                  {variables.length ? variables.map((item: VizStat) => (
                    <span key={item.label} className="inline-flex items-center gap-1 rounded-md border border-white/8 bg-white/[0.03] px-1.5 py-0.5 text-[10px] text-slate-300">
                      <span className="uppercase tracking-[0.1em] text-slate-500">{item.label}</span>
                      <span className="font-mono font-semibold text-slate-100">{String(item.value)}</span>
                    </span>
                  )) : <span className="text-[10px] text-slate-500">No tracked variables.</span>}
                </div>
              </section>
              {step.result && (
                <section className="min-w-0">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-neon-orange">Output</p>
                  <p className="mt-1 font-mono text-[10px] text-slate-200">{step.result}</p>
                </section>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className={`rounded-full border px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] ${playback.playing ? toneBadge.green : playback.atEnd ? toneBadge.orange : toneBadge.muted}`}>
                {playback.playing ? 'Playing' : playback.atEnd ? 'Finished' : 'Paused'}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-slate-300">
                Step <span className="font-semibold text-white">{playback.index + 1}</span> / {steps.length}
              </span>
              <div className="flex items-center gap-1">
                <button type="button" onClick={playback.reset} className="control-button flex h-8 w-8 items-center justify-center rounded-lg" aria-label="Restart"><RotateCcw size={14} /></button>
                <button type="button" onClick={playback.previous} disabled={playback.index === 0} className="control-button flex h-8 w-8 items-center justify-center rounded-lg" aria-label="Previous step"><SkipBack size={14} /></button>
                <button type="button" onClick={playback.toggle} className={`control-button flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold ${playback.playing ? 'border-neon-green/40 text-neon-green' : 'text-white'}`}>
                  {playback.playing ? <Pause size={14} /> : <Play size={14} />}
                  <span className="hidden sm:inline">{playback.playing ? 'Pause' : 'Play'}</span>
                </button>
                <button type="button" onClick={playback.next} disabled={playback.index >= steps.length - 1} className="control-button flex h-8 w-8 items-center justify-center rounded-lg" aria-label="Next step"><SkipForward size={14} /></button>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-white/5 px-3 py-1.5 lg:px-5">
            <label className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-slate-500">
              <Gauge size={12} className="text-neon-blue" />Speed
              <input type="range" min={1} max={5} step={1} value={speed} onChange={(event) => onSpeedChange(Number(event.target.value))} className="h-1.5 w-24 cursor-pointer appearance-none rounded-full bg-white/10 accent-neon-blue" />
              <span className="font-mono text-[10px] text-slate-300">{speed}/5</span>
            </label>
            <span className="text-[9px] uppercase tracking-[0.14em] text-slate-500">{meta.title}</span>
            <span className="ml-auto flex items-center gap-1.5 text-[9px] uppercase tracking-[0.14em] text-slate-500">
              <span className={`rounded-full border px-2 py-0.5 ${toneBadge[op.tone]}`}>{op.label}</span>
            </span>
          </div>
          <div className="h-1 bg-white/5">
            <motion.div className="h-full bg-gradient-to-r from-neon-blue via-neon-green to-neon-orange" animate={{ width: `${progress}%` }} transition={{ duration: 0.18 }} />
          </div>
        </header>

        <main className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
          <div className="flex shrink-0 items-end justify-between gap-3 border-b border-white/5 bg-dark-950 px-3 py-2 lg:px-5">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-neon-blue">Execution timeline</p>
              <h3 className="mt-0.5 text-sm font-semibold text-white sm:text-base">Iteration by iteration</h3>
            </div>
            <p className="hidden text-[10px] text-slate-500 sm:block">Previous iterations stay inspectable · current step follows playback</p>
          </div>
          <div ref={canvasRef} className="viz-timeline-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-3 pt-3 lg:px-5 lg:pb-4 lg:pt-4">
            <div className="mx-auto w-full space-y-2.5">
              {visibleSteps.map((item, index) => {
                const isActive = index === visibleSteps.length - 1;
                const rowOp = classify(item);
                return (
                  <article
                    key={index}
                    ref={isActive ? activeRowRef : undefined}
                    aria-current={isActive ? 'step' : undefined}
                    className={`relative scroll-mt-4 overflow-hidden rounded-2xl border px-3 py-2.5 transition-colors duration-200 sm:px-4 ${
                      isActive ? 'border-neon-blue/45 bg-dark-900/80 shadow-[0_0_0_1px_rgba(56,189,248,0.08),0_18px_50px_rgba(5,8,22,0.5)]' : 'border-white/8 bg-dark-950/55'
                    }`}
                  >
                    {isActive && <span className="absolute inset-y-0 left-0 w-0.5 bg-gradient-to-b from-neon-blue via-neon-green to-neon-orange" />}
                    <div className="grid gap-x-4 gap-y-2 lg:grid-cols-[96px_minmax(0,1fr)_minmax(250px,0.4fr)] lg:items-start">
                      <div className="flex items-center justify-between gap-2 lg:flex-col lg:items-start">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-500">Iter</span>
                          <span className={`font-mono text-xl font-semibold ${isActive ? 'text-white' : 'text-slate-300'}`}>{String(index + 1).padStart(2, '0')}</span>
                          <span className="text-[9px] text-slate-600">/ {steps.length}</span>
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 lg:flex-col lg:items-start">
                          <span className={`rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] ${toneBadge[rowOp.tone]}`}>{rowOp.label}</span>
                          {isActive && <span className="rounded-full border border-neon-blue/30 bg-neon-blue/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-neon-blue">Current</span>}
                        </div>
                      </div>
                      <div className="min-w-0 overflow-x-auto">
                        <GraphCanvas
                          graph={item.graph}
                          positions={item.positions}
                          nodeStates={item.nodeStates}
                          edgeStates={item.edgeStates}
                          nodeGroups={item.nodeGroups}
                          nodeLabels={item.nodeLabels}
                          current={item.current}
                          currentEdge={item.currentEdge}
                          compact
                          height={238}
                          ariaLabel={`Graph state at iteration ${index + 1}`}
                        />
                      </div>
                      <div className="min-w-0 border-t border-white/8 pt-2 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
                        <p className={`text-[9px] font-semibold uppercase tracking-[0.2em] ${isActive ? 'text-neon-blue' : 'text-slate-500'}`}>Step explanation</p>
                        <p className={`mt-1 text-xs leading-5 ${isActive ? 'text-slate-100' : 'text-slate-300'}`}>{item.message}</p>
                        {item.stats.length > 0 && (
                          <div className="mt-1.5 flex flex-wrap gap-1">
                            {item.stats.map((stat) => (
                              <span key={stat.label} className="rounded border border-white/8 bg-white/[0.03] px-1.5 py-0.5 text-[9px] text-slate-300">
                                <span className="uppercase tracking-[0.1em] opacity-70">{stat.label}</span> <span className="font-mono font-semibold">{String(stat.value)}</span>
                              </span>
                            ))}
                          </div>
                        )}
                        <CompactStructures step={item} />
                        {item.result && <p className="mt-1.5 text-[10px] text-neon-green">Result: <span className="font-mono">{item.result}</span></p>}
                      </div>
                    </div>
                  </article>
                );
              })}
              {note && <p className="mt-4 border-t border-white/5 pt-2 text-[10px] leading-4 text-slate-500">{note}</p>}
            </div>
          </div>
        </main>
      </div>
    </div>,
    document.body,
  );
};

export default DetailedGraphOverlay;
