import React, { useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { Gauge, Pause, Play, RotateCcw, SkipBack, SkipForward, X } from 'lucide-react';
import { usePlayback } from '../../../hooks/usePlayback';
import type { TreeAlgorithmMeta, TreeVizStep } from '../../../lib/viz/trees/types';
import type { VizStat } from '../../../lib/viz/types';
import TreeCanvas from './TreeCanvas';

const accentText = { blue: 'text-neon-blue', green: 'text-neon-green', orange: 'text-neon-orange' } as const;
type Tone = 'blue' | 'green' | 'orange' | 'red' | 'muted';
const toneBadge: Record<Tone, string> = {
  blue: 'border-neon-blue/35 bg-neon-blue/10 text-neon-blue',
  green: 'border-neon-green/35 bg-neon-green/10 text-neon-green',
  orange: 'border-neon-orange/35 bg-neon-orange/10 text-neon-orange',
  red: 'border-red-400/35 bg-red-400/10 text-red-300',
  muted: 'border-white/10 bg-white/5 text-slate-300',
};

const legendItems = [
  { label: 'Unvisited', className: 'border-slate-600 bg-dark-950' },
  { label: 'Active', className: 'border-neon-blue bg-neon-blue/20' },
  { label: 'Visited', className: 'border-neon-green bg-neon-green/15' },
  { label: 'Candidate', className: 'border-neon-orange bg-neon-orange/15' },
  { label: 'Rejected / deleted', className: 'border-red-400 bg-red-400/15' },
];

const classify = (step: TreeVizStep): { label: string; tone: Tone } => {
  const op = step.operation.toLowerCase();
  if (step.found === false && step.done) return { label: 'No result', tone: 'red' };
  if (step.found === true) return { label: 'Result', tone: 'green' };
  if (step.done) return { label: 'Complete', tone: 'green' };
  if (op.includes('invalid') || op.includes('delete') || op.includes('remove')) return { label: 'Update', tone: 'red' };
  if (op.includes('rotate') || op.includes('balance')) return { label: 'Rotate', tone: 'orange' };
  if (op.includes('compare') || op.includes('consider') || op.includes('candidate') || op.includes('choose')) return { label: 'Compare', tone: 'orange' };
  if (op.includes('visit') || op.includes('process') || op.includes('print') || op.includes('dequeue') || op.includes('pop')) return { label: 'Visit', tone: 'blue' };
  if (op.includes('insert') || op.includes('attach') || op.includes('create') || op.includes('combine') || op.includes('update')) return { label: 'Build', tone: 'blue' };
  if (op.includes('start') || op.includes('initialize') || op.includes('init') || op.includes('load')) return { label: 'Start', tone: 'muted' };
  return { label: step.operation, tone: 'blue' };
};

const whyForStep = (step: TreeVizStep, meta: TreeAlgorithmMeta): string => {
  const op = step.operation.toLowerCase();
  if (step.done && step.found === false) return 'The procedure finished without finding the requested result.';
  if (op.includes('rotate')) return 'A rotation changes the local parent-child links while preserving the in-order order of the tree.';
  if (op.includes('balance')) return 'The balance factor is outside {-1, 0, 1}, so the tree must rotate to restore the AVL invariant.';
  if (op.includes('delete') || op.includes('remove')) return 'The tree links are updated carefully so all remaining nodes stay reachable. A binary-search-tree deletion must preserve ordering.';
  if (op.includes('compare')) return 'The algorithm compares the target with the current node to decide which subtree can contain the answer.';
  if (op.includes('visit') || op.includes('print')) return 'This node is next in the traversal order, so its value is recorded now.';
  if (op.includes('dequeue')) return 'Breadth-first traversal removes the oldest discovered node from the queue before exploring its children.';
  if (op.includes('insert') || op.includes('attach') || op.includes('create')) return 'A new structural link is being established. Recompute affected metadata afterwards.';
  if (op.includes('combine') || op.includes('update')) return 'This value is derived from already-computed child information, so it is refreshed after the children.';
  if (op.includes('heap')) return 'The heap-order property compares each parent with its children and repairs violations by swapping.';
  if (op.includes('trie') || op.includes('word')) return 'Characters are consumed one at a time along a root-to-node path that represents a prefix.';
  if (op.includes('lca')) return 'The lowest common ancestor is the deepest node shared by both root-to-node paths.';
  if (op.includes('diameter') || op.includes('path')) return 'The best path through a node combines the best downward branch on its left and right sides.';
  return `This is the next valid step in ${meta.title}.`;
};

const shortMessage = (message: string, max = 62): string =>
  message.length > max ? `${message.slice(0, max - 1)}...` : message;

const sameList = (a: string[], b: string[]): boolean => a.length === b.length && a.every((value, index) => value === b[index]);

const buildChanges = (step: TreeVizStep, previous?: TreeVizStep): string[] => {
  if (!previous) return [];
  const changes: string[] = [];
  const previousStats = new Map(previous.stats.map((item) => [item.label, String(item.value)]));
  const nextStats = new Map(step.stats.map((item) => [item.label, String(item.value)]));
  step.stats.forEach((item) => {
    const before = previousStats.get(item.label);
    if (before !== undefined && before !== String(item.value)) changes.push(`${item.label}: ${before} -> ${item.value}`);
  });
  previous.stats.forEach((item) => {
    if (!nextStats.has(item.label)) changes.push(`${item.label}: removed`);
  });
  if (!sameList(step.queue, previous.queue)) changes.push(`Queue: ${previous.queue.join(', ') || 'empty'} -> ${step.queue.join(', ') || 'empty'}`);
  if (!sameList(step.stack, previous.stack)) changes.push(`Stack: ${previous.stack.join(', ') || 'empty'} -> ${step.stack.join(', ') || 'empty'}`);
  if (!sameList(step.order, previous.order)) changes.push(`Order: ${step.order.join(' -> ') || 'empty'}`);
  step.panels.forEach((panel, index) => {
    const before = previous.panels[index]?.values ?? [];
    if (!sameList(panel.values, before)) changes.push(`${panel.title}: ${panel.values.join(', ') || 'empty'}`);
  });
  if (step.result && step.result !== previous.result) changes.push(`Result: ${step.result}`);
  if (step.tree.nodes.length !== previous.tree.nodes.length) {
    changes.push(`Nodes: ${previous.tree.nodes.length} -> ${step.tree.nodes.length}`);
  }
  return changes.slice(0, 10);
};

const PanelSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="rounded-xl border border-white/8 bg-white/[0.02] p-2">
    <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500">{title}</p>
    <div className="mt-1">{children}</div>
  </section>
);

const Chips: React.FC<{ values: string[]; tone?: Tone }> = ({ values, tone = 'muted' }) =>
  values.length ? (
    <div className="flex flex-wrap gap-1">
      {values.map((value, index) => (
        <span key={`${value}-${index}`} className={`rounded border px-1.5 py-0.5 font-mono text-[9px] ${toneBadge[tone]}`}>{value}</span>
      ))}
    </div>
  ) : (
    <span className="text-[9px] text-slate-600">empty</span>
  );

const StepExplanation: React.FC<{ step: TreeVizStep; index: number; total: number; previous?: TreeVizStep; meta: TreeAlgorithmMeta }> = ({ step, index, total, previous, meta }) => {
  const op = classify(step);
  const why = whyForStep(step, meta);
  const changes = useMemo(() => buildChanges(step, previous), [step, previous]);
  return (
    <div className="panel rounded-2xl p-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-neon-blue">Step explanation</p>
          <p className="mt-0.5 text-[10px] text-slate-500">Iteration {index + 1} of {total}</p>
        </div>
        <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] ${toneBadge[op.tone]}`}>{op.label}</span>
      </div>
      <p className="mt-2 text-sm leading-5 text-slate-100" aria-live="polite">{step.message}</p>
      <div className="mt-3 space-y-2">
        <div className="rounded-xl border border-neon-blue/15 bg-neon-blue/[0.04] p-2">
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-neon-blue">Why</p>
          <p className="mt-1 text-[11px] leading-4 text-slate-300">{why}</p>
        </div>
        <div className="rounded-xl border border-white/8 bg-dark-950/40 p-2">
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500">Variable changes</p>
          {changes.length > 0 ? (
            <div className="mt-1 flex flex-wrap gap-1">
              {changes.map((change) => <span key={change} className="rounded border border-white/8 bg-white/[0.03] px-1.5 py-0.5 font-mono text-[9px] text-slate-300">{change}</span>)}
            </div>
          ) : (
            <p className="mt-1 text-[10px] text-slate-500">No tracked value changed in this step.</p>
          )}
        </div>
      </div>
    </div>
  );
};

const HistoryPanel: React.FC<{ steps: TreeVizStep[]; index: number; playing: boolean; onSelect: (index: number) => void }> = ({ steps, index, playing, onSelect }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const container = containerRef.current;
    const active = activeRef.current;
    if (!container || !active) return;
    const frame = requestAnimationFrame(() => {
      const containerRect = container.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();
      if (activeRect.top < containerRect.top + 8 || activeRect.bottom > containerRect.bottom - 8) {
        const target = container.scrollTop + activeRect.top - containerRect.top - 12;
        container.scrollTo({ top: Math.max(0, target), behavior: playing ? 'auto' : 'smooth' });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [index, playing]);

  return (
    <div className="panel rounded-2xl p-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-neon-orange">Execution history</p>
        <span className="text-[9px] text-slate-500">{steps.length} steps</span>
      </div>
      <div ref={containerRef} className="viz-timeline-scroll mt-2 max-h-56 space-y-1 overflow-y-auto pr-1">
        {steps.map((item, itemIndex) => {
          const op = classify(item);
          const isActive = itemIndex === index;
          return (
            <button
              key={itemIndex}
              ref={isActive ? activeRef : undefined}
              type="button"
              onClick={() => onSelect(itemIndex)}
              aria-current={isActive ? 'step' : undefined}
              className={`grid w-full grid-cols-[auto_auto_minmax(0,1fr)] items-center gap-1.5 rounded-lg border px-1.5 py-1 text-left transition-colors ${
                isActive ? 'border-neon-blue/40 bg-neon-blue/10' : 'border-white/8 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.05]'
              }`}
            >
              <span className={`font-mono text-[9px] ${isActive ? 'text-white' : 'text-slate-500'}`}>{String(itemIndex + 1).padStart(2, '0')}</span>
              <span className={`rounded border px-1 py-0.5 text-[8px] font-semibold uppercase tracking-[0.1em] ${toneBadge[op.tone]}`}>{op.label}</span>
              <span className={`min-w-0 truncate text-[9px] ${isActive ? 'text-slate-200' : 'text-slate-500'}`}>{shortMessage(item.message)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

interface Props {
  title: string;
  description?: string;
  steps: TreeVizStep[];
  startIndex: number;
  speed: number;
  accent?: keyof typeof accentText;
  note?: string;
  onSpeedChange: (speed: number) => void;
  onClose: () => void;
  inputSummary?: string;
  meta: TreeAlgorithmMeta;
}

const DetailedTreeOverlay: React.FC<Props> = ({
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
  const safeStart = Math.max(0, Math.min(startIndex, Math.max(0, steps.length - 1)));
  const step = steps[playback.index] ?? steps[0];
  const previousStep = playback.index > 0 ? steps[playback.index - 1] : undefined;
  const sessionSummary = steps[0]?.inputSummary ?? inputSummary;
  const variables = useMemo(() => step?.stats ?? [], [step]);
  const op = useMemo(() => (step ? classify(step) : { label: 'Step', tone: 'muted' as Tone }), [step]);
  const animationMs = Math.max(120, 380 - speed * 42);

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
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-500">Tree input</p>
                <p className="mt-1 truncate font-mono text-[10px] text-slate-300">{sessionSummary || 'empty'}</p>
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
          <div className="grid min-h-0 flex-1 gap-3 overflow-y-auto p-3 lg:grid-cols-[minmax(0,1fr)_minmax(340px,0.38fr)] lg:overflow-hidden lg:p-4">
            <section className="flex min-h-[360px] min-w-0 flex-col rounded-2xl border border-white/8 bg-dark-950/55 p-3 lg:min-h-0">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-neon-blue">Persistent tree canvas</p>
                  <h3 className="mt-0.5 text-sm font-semibold text-white sm:text-base">One tree - live execution</h3>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 text-[9px] text-slate-500">
                  <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5">Iteration {playback.index + 1}/{steps.length}</span>
                  <span className="rounded-full border border-neon-green/25 bg-neon-green/10 px-2 py-0.5 text-neon-green">Snapshots restored</span>
                </div>
              </div>
              <div className="graph-canvas-fit mt-2 flex min-h-[280px] flex-1 items-center justify-center overflow-hidden rounded-2xl border border-white/8 bg-dark-950/40 p-2 lg:min-h-0">
                <TreeCanvas
                  tree={step.tree}
                  positions={step.positions}
                  nodeStates={step.nodeStates}
                  edgeStates={step.edgeStates}
                  nodeGroups={step.nodeGroups}
                  nodeLabels={step.nodeLabels}
                  current={step.current}
                  currentEdge={step.currentEdge}
                  height={620}
                  transitionMs={animationMs}
                  ariaLabel={`Persistent tree canvas for ${title}`}
                />
              </div>
              <div className="viz-legend mt-2 flex flex-wrap gap-3 border-t border-white/8 pt-2">
                {legendItems.map((item) => (
                  <span key={item.label} className="flex items-center gap-1.5 text-[9px] text-slate-400">
                    <span className={`h-2.5 w-2.5 rounded-sm border ${item.className}`} />
                    {item.label}
                  </span>
                ))}
              </div>
            </section>

            <aside className="viz-timeline-scroll min-h-0 space-y-2 lg:overflow-y-auto lg:pr-1">
              <StepExplanation step={step} index={playback.index} total={steps.length} previous={previousStep} meta={meta} />
              <div className="panel rounded-2xl p-3">
                <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-neon-green">Live context</p>
                <div className="mt-2 space-y-2">
                  {step.current && <PanelSection title="Current node"><Chips values={[step.current]} tone="blue" /></PanelSection>}
                  {step.queue.length > 0 && <PanelSection title="Queue"><Chips values={step.queue} tone="blue" /></PanelSection>}
                  {step.stack.length > 0 && <PanelSection title="Stack"><Chips values={step.stack} tone="orange" /></PanelSection>}
                  {step.order.length > 0 && <PanelSection title="Order"><Chips values={step.order} tone="green" /></PanelSection>}
                  {step.panels.map((panel) => (
                    <PanelSection key={panel.title} title={panel.title}><Chips values={panel.values} /></PanelSection>
                  ))}
                  {!step.current && step.queue.length === 0 && step.stack.length === 0 && step.order.length === 0 && step.panels.length === 0 && (
                    <p className="text-[10px] text-slate-500">No additional tracked structures in this step.</p>
                  )}
                </div>
              </div>
              <HistoryPanel steps={steps} index={playback.index} playing={playback.playing} onSelect={playback.goTo} />
              {note && <p className="px-1 text-[10px] leading-4 text-slate-500">{note}</p>}
            </aside>
          </div>
        </main>
      </div>
    </div>,
    document.body,
  );
};

export default DetailedTreeOverlay;
