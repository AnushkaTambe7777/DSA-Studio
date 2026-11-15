import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import type { VizStep } from '../../lib/viz/types';
import { usePlayback } from '../../hooks/usePlayback';
import QueueCanvas from './QueueCanvas';
import DetailedQueueOverlay from './DetailedQueueOverlay';
import Transport from './Transport';

export type QueueInputKind = 'none' | 'array' | 'operations' | 'string' | 'k' | 'grid' | 'tree' | 'graph' | 'gas' | 'stream';

const accentText = { blue: 'text-neon-blue', green: 'text-neon-green', orange: 'text-neon-orange' } as const;

const legendItems = [
  { label: 'Active / current', className: 'border-neon-blue/70 bg-neon-blue/10' },
  { label: 'Enqueue / insert', className: 'border-neon-orange bg-neon-orange/15' },
  { label: 'Dequeued / result', className: 'border-neon-green/60 bg-neon-green/10' },
  { label: 'Visited / empty', className: 'border-white/10 bg-white/5' },
];

interface QueueVizPlayerProps {
  title: string;
  description?: string;
  note?: string;
  accent?: keyof typeof accentText;
  inputKind?: QueueInputKind;
  initialInput?: string;
  inputLabel?: string;
  buildSteps: (input: string) => VizStep[];
}

const randomByKind = (kind: QueueInputKind): string => {
  switch (kind) {
    case 'array': return '10, 20, 30, 40';
    case 'operations': return 'enqueue 10, enqueue 20, dequeue, enqueue 30';
    case 'string': return 'aabc';
    case 'k': return '1, 2, 3, 4, 5; k=3';
    case 'grid': return '[[2,1,1],[1,1,0],[0,1,1]]';
    case 'graph': return '0:1,2;1:0,3;2:0,3;3:1,2';
    case 'gas': return 'gas=1,2,3,4,5; cost=3,4,5,1,2';
    case 'stream': return 'a, a, b, c';
    default: return '';
  }
};

const QueueVizPlayer: React.FC<QueueVizPlayerProps> = ({
  title, description, note, accent = 'blue', inputKind = 'none', initialInput = '', inputLabel = 'Input', buildSteps,
}) => {
  const [input, setInput] = useState(initialInput);
  const [draft, setDraft] = useState(initialInput);
  const [speed, setSpeed] = useState(3);
  const [detailOpen, setDetailOpen] = useState(false);

  const steps = useMemo(() => {
    try {
      const built = buildSteps(input);
      return built.length > 0 ? built : [{ queue: [], message: 'No steps available.' } satisfies VizStep];
    } catch {
      return [{ queue: [], message: 'Could not build steps for this input.' } satisfies VizStep];
    }
  }, [buildSteps, input]);

  const playback = usePlayback(steps.length, speed);
  const step = steps[playback.index] ?? steps[steps.length - 1];

  const applyCustom = () => { setInput(draft); playback.reset(); };
  const randomize = () => { const v = randomByKind(inputKind); setDraft(v); setInput(v); playback.reset(); };
  const openDetailed = () => { playback.pause(); setDetailOpen(true); };

  const outputStr = step.output === undefined ? null : Array.isArray(step.output) ? `[${step.output.join(', ')}]` : String(step.output);

  return (
    <section className="panel rounded-3xl p-4 lg:p-5">
      <div className="flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className={`text-xs font-semibold uppercase tracking-[0.3em] ${accentText[accent]}`}>Live Visualization</p>
          <h3 className="mt-1 text-xl font-semibold text-white">{title}</h3>
          {description && <p className="viz-description subtle-text mt-1 max-w-3xl text-xs leading-5 line-clamp-2">{description}</p>}
        </div>
        <button type="button" onClick={openDetailed} className="control-button flex items-center gap-2 rounded-2xl border-neon-blue/35 px-4 py-2.5 text-sm font-semibold text-white" aria-label={`Visualize ${title} in detail`}>
          <Maximize2 size={16} className="text-neon-blue" /> Visualize in Detail
        </button>
      </div>

      {inputKind !== 'none' && (
        <div className="mt-3 grid gap-3 rounded-2xl border border-white/8 bg-dark-950/40 p-3 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <label className="text-xs uppercase tracking-[0.18em] text-slate-500" htmlFor={`${title}-in`}>{inputLabel}</label>
            <input id={`${title}-in`} value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') applyCustom(); }} spellCheck={false}
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-dark-950/70 px-3 py-2 font-mono text-sm text-slate-100 outline-none transition-colors focus:border-neon-blue/50" aria-label={inputLabel} />
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={applyCustom} className="control-button rounded-xl px-4 py-2 text-sm text-white">Apply</button>
            <button type="button" onClick={randomize} className="control-button rounded-xl px-4 py-2 text-sm text-white">↻ Random</button>
          </div>
        </div>
      )}

      {note && <p className="viz-note mt-1.5 text-[11px] leading-4 text-slate-500 line-clamp-2">{note}</p>}

      <div className="mt-3 rounded-2xl border border-white/8 bg-dark-900/50 p-3" aria-live="polite">
        <div className="flex flex-wrap items-center gap-2">
          {step.operation && <span className="rounded-full border border-neon-blue/25 bg-neon-blue/10 px-3 py-1 text-xs font-medium text-neon-blue">{step.operation}</span>}
          {step.found === true && <span className="rounded-full border border-neon-green/30 bg-neon-green/10 px-3 py-1 text-xs font-medium text-neon-green">Result found</span>}
          {step.found === false && <span className="rounded-full border border-red-400/30 bg-red-400/10 px-3 py-1 text-xs font-medium text-red-300">No result</span>}
          {step.done === true && <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">Complete</span>}
          {outputStr !== null && <span className="rounded-full border border-neon-green/25 bg-neon-green/10 px-3 py-1 text-xs font-medium text-neon-green">Output: {outputStr}</span>}
        </div>
        <motion.p key={playback.index} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.15 }} className="mt-2 text-xs leading-5 text-slate-200">{step.message}</motion.p>
        {step.stats && step.stats.length > 0 && (
          <div className="mt-1.5 flex flex-wrap gap-2">
            {step.stats.map((item) => (
              <span key={item.label} className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-slate-300">{item.label}: <span className="font-mono text-neon-green">{String(item.value)}</span></span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-3 overflow-x-auto rounded-2xl border border-white/8 bg-dark-900/50 p-4">
        <QueueCanvas queue={step.queue ?? []} kind={step.queueKind} capacity={step.queueCapacity} frontIndex={step.frontIndex} rearIndex={step.rearIndex}
          grid={step.grid} gridStates={step.gridStates} highlightCells={step.highlightCells} treeLevels={step.treeLevels} />
      </div>

      <div className="viz-legend mt-3 flex flex-wrap gap-3 border-t border-white/8 pt-3">
        {legendItems.map((item) => (
          <span key={item.label} className="flex items-center gap-2 text-[10px] text-slate-400"><span className={`h-3 w-3 rounded-sm border ${item.className}`} />{item.label}</span>
        ))}
      </div>

      <div className="mt-3">
        <Transport index={playback.index} total={steps.length} playing={playback.playing} speed={speed} onTogglePlay={playback.toggle} onNext={playback.next} onPrevious={playback.previous} onReset={playback.reset} onSpeedChange={setSpeed} />
      </div>

      {detailOpen && (
        <DetailedQueueOverlay title={title} description={description} steps={steps} startIndex={playback.index} speed={speed} accent={accent} note={note} onSpeedChange={setSpeed} onClose={() => setDetailOpen(false)} inputSummary={step.inputSummary ?? input} />
      )}
    </section>
  );
};

export default QueueVizPlayer;
