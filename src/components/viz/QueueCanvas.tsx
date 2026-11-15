import React from 'react';
import { motion } from 'framer-motion';
import type { CellState, QueueKind, QueueNode, VizCell } from '../../lib/viz/types';

const cellStyles: Record<CellState, string> = {
  default: 'border-white/10 bg-dark-800/60 text-slate-100',
  active: 'border-neon-blue bg-neon-blue/15 text-white shadow-[0_0_22px_rgba(56,189,248,0.25)]',
  compare: 'border-neon-blue/70 bg-neon-blue/10 text-neon-blue',
  swap: 'border-neon-orange bg-neon-orange/15 text-neon-orange',
  sorted: 'border-neon-green/50 bg-neon-green/10 text-neon-green',
  pivot: 'border-neon-orange bg-neon-orange/20 text-neon-orange ring-1 ring-neon-orange/40',
  found: 'border-neon-green bg-neon-green/20 text-neon-green shadow-[0_0_24px_rgba(74,222,128,0.28)]',
  eliminated: 'border-white/5 bg-dark-900/40 text-slate-600 opacity-40',
  window: 'border-neon-blue/30 bg-neon-blue/5 text-slate-100',
  min: 'border-neon-green bg-neon-green/12 text-neon-green',
  key: 'border-neon-orange bg-neon-orange/12 text-neon-orange',
  visited: 'border-white/10 bg-white/5 text-slate-400',
};

interface QueueCanvasProps {
  queue: QueueNode[];
  kind?: QueueKind;
  capacity?: number;
  frontIndex?: number | null;
  rearIndex?: number | null;
  grid?: (number | string)[][];
  gridStates?: CellState[][];
  highlightCells?: VizCell[];
  treeLevels?: QueueNode[][];
  size?: 'default' | 'detail';
}

const slotState = (node?: QueueNode): CellState => node?.state ?? 'default';

const QueueCanvas: React.FC<QueueCanvasProps> = ({
  queue,
  kind = 'linear',
  capacity,
  frontIndex = null,
  rearIndex = null,
  grid,
  gridStates,
  highlightCells = [],
  treeLevels,
  size = 'default',
}) => {
  const isDetail = size === 'detail';
  const cellW = isDetail ? 'w-14 h-12' : 'w-16 h-14';
  const text = isDetail ? 'text-sm' : 'text-base';

  if (treeLevels && treeLevels.length > 0) {
    return (
      <div className="space-y-3">
        {treeLevels.map((level, li) => (
          <div key={li} className="flex flex-wrap items-center justify-center gap-2">
            {level.map((n, ni) => (
              <div key={`${li}-${ni}`} className={`relative flex ${isDetail ? 'h-10 w-10 text-xs' : 'h-12 w-12 text-sm'} items-center justify-center rounded-full border ${cellStyles[n.state ?? 'default']}`}>
                <span className="font-mono font-semibold">{n.label ? `${n.label}:${n.value}` : String(n.value)}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    );
  }

  if (grid && grid.length > 0) {
    const hl = new Set(highlightCells.map((c) => `${c.row},${c.col}`));
    return (
      <div className="inline-flex flex-col gap-1">
        {grid.map((row, r) => (
          <div key={r} className="flex gap-1">
            {row.map((val, c) => {
              const st = highlightCells.find((h) => h.row === r && h.col === c)?.state ?? gridStates?.[r]?.[c] ?? (hl.has(`${r},${c}`) ? 'active' : 'default');
              return (
                <div key={`${r}-${c}`} className={`flex ${isDetail ? 'h-9 w-9 text-[11px]' : 'h-11 w-11 text-xs'} items-center justify-center rounded-lg border ${cellStyles[st]}`}>
                  <span className="font-mono font-semibold">{String(val)}</span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    );
  }

  const isCircular = kind === 'circular';
  const isLinked = kind === 'linked';
  const isDeque = kind === 'deque';
  const totalSlots = isCircular ? (capacity ?? Math.max(queue.length, 1)) : queue.length;
  const slots: (QueueNode | null)[] = isCircular
    ? Array.from({ length: totalSlots }, (_, i) => queue[i] ?? null)
    : [...queue];

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
        {isLinked ? <span>FRONT (head) →</span> : isDeque ? <span>Front end ↔ Rear end</span> : <span>FRONT → FIFO → REAR</span>}
      </div>
      <div className="flex flex-wrap items-end gap-2">
        {slots.length === 0 ? (
          <div className={`flex items-center justify-center rounded-xl border border-dashed border-white/15 px-6 text-slate-500 ${cellW}`}>
            Empty
          </div>
        ) : (
          slots.map((node, i) => {
            const isFront = frontIndex === i;
            const isRear = rearIndex === i;
            const empty = !node && isCircular;
            return (
              <div key={i} className="flex flex-col items-center gap-1">
                <div className="flex h-5 items-center gap-1">
                  {isFront && <span className="rounded border border-neon-blue/40 bg-neon-blue/10 px-1.5 py-0.5 text-[9px] font-semibold text-neon-blue">FRONT</span>}
                  {isRear && <span className="rounded border border-neon-orange/40 bg-neon-orange/10 px-1.5 py-0.5 text-[9px] font-semibold text-neon-orange">REAR</span>}
                </div>
                <motion.div
                  layout
                  className={`relative flex ${cellW} flex-col items-center justify-center rounded-xl border ${empty ? 'border-dashed border-white/10 bg-dark-950/30 text-slate-600' : cellStyles[slotState(node ?? undefined)]}`}
                  title={node?.label ? `${node.label}: ${node.value}` : `index ${i}`}
                >
                  {empty ? <span className="text-xs">—</span> : (
                    <>
                      <span className={`font-mono font-semibold ${text}`}>{String(node!.value)}</span>
                      {node?.priority !== undefined && <span className="text-[9px] text-neon-orange">p:{String(node.priority)}</span>}
                      {node?.label && <span className="text-[9px] text-slate-400">{node.label}</span>}
                    </>
                  )}
                </motion.div>
                <div className="flex flex-col items-center text-[10px] text-slate-500">
                  <span className="font-mono">[{i}]</span>
                  {isLinked && i < slots.length - 1 && <span className="text-neon-blue">→</span>}
                </div>
              </div>
            );
          })
        )}
      </div>
      {(isCircular || capacity !== undefined) && (
        <div className="mt-1 flex flex-wrap gap-3 text-xs text-slate-400">
          <span>Capacity: <span className="font-mono text-neon-orange">{capacity ?? totalSlots}</span></span>
          <span>FRONT idx: <span className="font-mono text-neon-blue">{frontIndex ?? '-'}</span></span>
          <span>REAR idx: <span className="font-mono text-neon-orange">{rearIndex ?? '-'}</span></span>
          {isCircular && <span>Wrap: <span className="font-mono text-neon-green">(i+1)%{capacity ?? totalSlots}</span></span>}
        </div>
      )}
    </div>
  );
};

export default QueueCanvas;
