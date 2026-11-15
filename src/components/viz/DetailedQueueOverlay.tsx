import React, { useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { Gauge, Pause, Play, RotateCcw, SkipBack, SkipForward, X } from 'lucide-react';
import { usePlayback } from '../../hooks/usePlayback';
import type { VizStat, VizStep } from '../../lib/viz/types';
import QueueCanvas from './QueueCanvas';

const accentText = { blue: 'text-neon-blue', green: 'text-neon-green', orange: 'text-neon-orange' } as const;
type Tone = 'blue' | 'green' | 'orange' | 'red' | 'muted';
const toneBadge: Record<Tone, string> = {
  blue: 'border-neon-blue/35 bg-neon-blue/10 text-neon-blue',
  green: 'border-neon-green/35 bg-neon-green/10 text-neon-green',
  orange: 'border-neon-orange/35 bg-neon-orange/10 text-neon-orange',
  red: 'border-red-400/35 bg-red-400/10 text-red-300',
  muted: 'border-white/10 bg-white/5 text-slate-300',
};

const classify = (step: VizStep): { label: string; tone: Tone } => {
  const op = (step.operation ?? '').toLowerCase();
  if (step.found === false) return { label: 'Not found', tone: 'red' };
  if (step.done && step.found === true) return { label: 'Result', tone: 'green' };
  if (step.done) return { label: 'Complete', tone: 'green' };
  if (op.includes('enqueue') || op.includes('push') || op.includes('insert')) return { label: 'Enqueue', tone: 'orange' };
  if (op.includes('dequeue') || op.includes('pop') || op.includes('remove')) return { label: 'Dequeue', tone: 'orange' };
  if (op.includes('visit') || op.includes('process') || op.includes('explore')) return { label: 'Visit', tone: 'blue' };
  if (op.includes('init') || op.includes('start')) return { label: 'Start', tone: 'muted' };
  return { label: step.operation || 'Step', tone: 'blue' };
};

interface Props {
  title: string; description?: string; steps: VizStep[]; startIndex: number; speed: number;
  accent?: keyof typeof accentText; note?: string; onSpeedChange: (s: number) => void; onClose: () => void; inputSummary?: string;
}

const DetailedQueueOverlay: React.FC<Props> = ({ title, steps, startIndex, speed, accent = 'blue', note, onSpeedChange, onClose, inputSummary }) => {
  const playback = usePlayback(steps.length, speed);
  const dialogRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const activeRowRef = useRef<HTMLElement | null>(null);
  const safeStart = Math.max(0, Math.min(startIndex, Math.max(0, steps.length - 1)));
  const step = steps[playback.index] ?? steps[0];
  const visibleSteps = steps.slice(0, playback.index + 1);
  const variables = useMemo(() => step?.stats ?? [], [step]);
  const op = useMemo(() => (step ? classify(step) : { label: 'Step', tone: 'muted' as Tone }), [step]);

  useEffect(() => { playback.goTo(safeStart); }, [playback.goTo, safeStart]);
  useEffect(() => {
    const prev = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialogRef.current?.focus();
    const overflow = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = overflow; prev?.focus(); };
  }, []);
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest('input,textarea,select,[contenteditable="true"]')) return;
      if ((e.key === ' ' || e.key === 'Enter') && t?.closest('button,a')) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'Escape') { e.preventDefault(); onClose(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); playback.next(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); playback.previous(); }
      else if (e.key === ' ') { e.preventDefault(); playback.toggle(); }
    };
    window.addEventListener('keydown', h, true); return () => window.removeEventListener('keydown', h, true);
  }, [onClose, playback]);
  useEffect(() => {
    const canvas = canvasRef.current, row = activeRowRef.current; if (!canvas || !row) return;
    const f = requestAnimationFrame(() => {
      const cr = canvas.getBoundingClientRect(), rr = row.getBoundingClientRect();
      if (rr.top < cr.top + 16 || rr.bottom > cr.bottom - 20) {
        const target = Math.max(0, canvas.scrollTop + rr.top - cr.top - Math.max(16, (canvas.clientHeight - rr.height) / 2));
        canvas.scrollTo({ top: target, behavior: playback.playing ? 'auto' : 'smooth' });
      }
    });
    return () => cancelAnimationFrame(f);
  }, [playback.index, playback.playing]);

  if (!step) return null;
  const progress = steps.length > 1 ? ((playback.index + 1) / steps.length) * 100 : 100;
  const outputStr = step.output === undefined ? null : Array.isArray(step.output) ? `[${step.output.join(', ')}]` : String(step.output);

  return createPortal(
    <div ref={dialogRef} tabIndex={-1} className="viz-detail-overlay fixed inset-0 z-[120] flex flex-col overflow-hidden text-slate-100 outline-none" role="dialog" aria-modal="true" aria-label={`${title} detailed dry run`}>
      <div className="viz-detail-grid flex h-full min-h-0 flex-col">
        <header className="relative z-20 shrink-0 border-b border-white/10 bg-dark-950/90 backdrop-blur-xl">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-3 py-2 lg:px-5">
            <div className="flex min-w-0 items-center gap-2.5">
              <button type="button" onClick={onClose} className="control-button flex h-9 w-9 items-center justify-center rounded-xl text-slate-200" aria-label="Close"><X size={17} /></button>
              <div className="min-w-0">
                <p className={`text-[9px] font-semibold uppercase tracking-[0.28em] ${accentText[accent]}`}>Detailed dry run</p>
                <h2 className="truncate text-base font-semibold text-white sm:text-lg">{title}</h2>
              </div>
            </div>
            <div className="flex w-full min-w-0 flex-wrap items-center gap-2 xl:w-auto xl:flex-1 lg:gap-3">
              <section className="min-w-0 sm:flex-1"><p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-500">Input</p><p className="mt-1 truncate font-mono text-[10px] text-slate-300">{inputSummary || '—'}</p></section>
              <section className="min-w-0 sm:flex-[1.35]"><p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-neon-green">Live variables</p>
                <div className="mt-1 flex flex-wrap gap-1">{variables.length ? variables.map((v: VizStat) => <span key={v.label} className="inline-flex items-center gap-1 rounded-md border border-white/8 bg-white/[0.03] px-1.5 py-0.5 text-[10px] text-slate-300"><span className="uppercase tracking-[0.1em] text-slate-500">{v.label}</span><span className="font-mono font-semibold text-slate-100">{String(v.value)}</span></span>) : <span className="text-[10px] text-slate-500">No tracked variables.</span>}</div>
              </section>
              {outputStr !== null && <section className="min-w-0"><p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-neon-orange">Output</p><p className="mt-1 font-mono text-[10px] text-slate-200">{outputStr}</p></section>}
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className={`rounded-full border px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] ${playback.playing ? toneBadge.green : playback.atEnd ? toneBadge.orange : toneBadge.muted}`}>{playback.playing ? 'Playing' : playback.atEnd ? 'Finished' : 'Paused'}</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-slate-300">Step <span className="font-semibold text-white">{playback.index + 1}</span> / {steps.length}</span>
              <div className="flex items-center gap-1">
                <button type="button" onClick={playback.reset} className="control-button flex h-8 w-8 items-center justify-center rounded-lg"><RotateCcw size={14} /></button>
                <button type="button" onClick={playback.previous} disabled={playback.index === 0} className="control-button flex h-8 w-8 items-center justify-center rounded-lg"><SkipBack size={14} /></button>
                <button type="button" onClick={playback.toggle} className={`control-button flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold ${playback.playing ? 'border-neon-green/40 text-neon-green' : 'text-white'}`}>{playback.playing ? <Pause size={14} /> : <Play size={14} />}<span className="hidden sm:inline">{playback.playing ? 'Pause' : 'Play'}</span></button>
                <button type="button" onClick={playback.next} disabled={playback.index >= steps.length - 1} className="control-button flex h-8 w-8 items-center justify-center rounded-lg"><SkipForward size={14} /></button>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-white/5 px-3 py-1.5 lg:px-5">
            <label className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-slate-500"><Gauge size={12} className="text-neon-blue" />Speed<input type="range" min={1} max={5} step={1} value={speed} onChange={(e) => onSpeedChange(Number(e.target.value))} className="h-1.5 w-24 cursor-pointer appearance-none rounded-full bg-white/10 accent-neon-blue" /><span className="font-mono text-[10px] text-slate-300">{speed}/5</span></label>
            <span className="ml-auto flex items-center gap-1.5 text-[9px] uppercase tracking-[0.14em] text-slate-500"><span className={`rounded-full border px-2 py-0.5 ${toneBadge[op.tone]}`}>{op.label}</span></span>
          </div>
          <div className="h-1 bg-white/5"><motion.div className="h-full bg-gradient-to-r from-neon-blue via-neon-green to-neon-orange" animate={{ width: `${progress}%` }} transition={{ duration: 0.18 }} /></div>
        </header>

        <main className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
          <div className="flex shrink-0 items-end justify-between gap-3 border-b border-white/5 bg-dark-950 px-3 py-2 lg:px-5">
            <div><p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-neon-blue">Execution timeline</p><h3 className="mt-0.5 text-sm font-semibold text-white sm:text-base">Iteration by iteration</h3></div>
          </div>
          <div ref={canvasRef} className="viz-timeline-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-3 pt-3 lg:px-5 lg:pb-4 lg:pt-4">
            <div className="mx-auto w-full space-y-2.5">
              {visibleSteps.map((item, index) => {
                const isActive = index === visibleSteps.length - 1; const rop = classify(item);
                const out = item.output === undefined ? null : Array.isArray(item.output) ? `[${item.output.join(', ')}]` : String(item.output);
                return (
                  <article key={index} ref={isActive ? activeRowRef : undefined} aria-current={isActive ? 'step' : undefined} className={`relative scroll-mt-4 overflow-hidden rounded-2xl border px-3 py-2.5 transition-colors duration-200 sm:px-4 ${isActive ? 'border-neon-blue/45 bg-dark-900/80 shadow-[0_0_0_1px_rgba(56,189,248,0.08),0_18px_50px_rgba(5,8,22,0.5)]' : 'border-white/8 bg-dark-950/55'}`}>
                    {isActive && <span className="absolute inset-y-0 left-0 w-0.5 bg-gradient-to-b from-neon-blue via-neon-green to-neon-orange" />}
                    <div className="grid gap-x-4 gap-y-2 lg:grid-cols-[96px_minmax(0,1fr)_minmax(260px,0.42fr)] lg:items-start">
                      <div className="flex items-center justify-between gap-2 lg:flex-col lg:items-start">
                        <div className="flex items-baseline gap-1.5"><span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-500">Iter</span><span className={`font-mono text-xl font-semibold ${isActive ? 'text-white' : 'text-slate-300'}`}>{String(index + 1).padStart(2, '0')}</span><span className="text-[9px] text-slate-600">/ {steps.length}</span></div>
                        <div className="flex flex-wrap items-center gap-1.5 lg:flex-col lg:items-start"><span className={`rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] ${toneBadge[rop.tone]}`}>{rop.label}</span>{isActive && <span className="rounded-full border border-neon-blue/30 bg-neon-blue/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-neon-blue">Current</span>}</div>
                      </div>
                      <div className="min-w-0 overflow-x-auto"><QueueCanvas queue={item.queue ?? []} kind={item.queueKind} capacity={item.queueCapacity} frontIndex={item.frontIndex} rearIndex={item.rearIndex} grid={item.grid} gridStates={item.gridStates} highlightCells={item.highlightCells} treeLevels={item.treeLevels} size="detail" /></div>
                      <div className="min-w-0 border-t border-white/8 pt-2 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
                        <p className={`text-[9px] font-semibold uppercase tracking-[0.2em] ${isActive ? 'text-neon-blue' : 'text-slate-500'}`}>Step explanation</p>
                        <p className={`mt-1 text-xs leading-5 ${isActive ? 'text-slate-100' : 'text-slate-300'}`}>{item.message}</p>
                        {item.stats && item.stats.length > 0 && <div className="mt-1.5 flex flex-wrap gap-1">{item.stats.map((s) => <span key={s.label} className="rounded border border-white/8 bg-white/[0.03] px-1.5 py-0.5 text-[9px] text-slate-300"><span className="uppercase tracking-[0.1em] opacity-70">{s.label}</span> <span className="font-mono font-semibold">{String(s.value)}</span></span>)}</div>}
                        {out !== null && <p className="mt-1.5 text-[10px] text-neon-green">Output: <span className="font-mono">{out}</span></p>}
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
    </div>, document.body);
};

export default DetailedQueueOverlay;
