import React from 'react';
import { motion } from 'framer-motion';
import type { CellState } from '../../lib/viz/types';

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

interface StackCanvasProps {
  stack: (number | string)[];
  states?: CellState[];
  capacity?: number;
  showTopPointer?: boolean;
  size?: 'default' | 'detail';
}

const StackCanvas: React.FC<StackCanvasProps> = ({ stack, states, capacity, showTopPointer = true, size = 'default' }) => {
  const isDetail = size === 'detail';
  const rows = capacity && capacity > stack.length
    ? [...Array(capacity - stack.length).fill(null), ...stack]
    : [...stack];
  const displayRows = [...rows].reverse(); // render top at top

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-start gap-3">
        <div className="flex flex-col items-center">
          {showTopPointer && (
            <div className="mb-1 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-neon-blue">
              <span>TOP</span>
              <span>↓</span>
            </div>
          )}
          <div className={`flex flex-col overflow-hidden rounded-xl border border-white/10 bg-dark-950/50 ${isDetail ? 'min-w-[120px]' : 'min-w-[150px]'}`}>
            {displayRows.length === 0 ? (
              <div className={`flex items-center justify-center border-b border-white/5 text-slate-500 ${isDetail ? 'h-10 px-4 text-xs' : 'h-12 px-6 text-sm'}`}>
                Empty stack
              </div>
            ) : (
              displayRows.map((value, renderIdx) => {
                const actualIdxFromBottom = rows.length - 1 - renderIdx;
                const stackIdx = capacity && capacity > stack.length ? actualIdxFromBottom - (capacity - stack.length) : actualIdxFromBottom;
                const isEmptySlot = value === null;
                const state = !isEmptySlot && stackIdx >= 0 ? (states?.[stackIdx] ?? 'default') : 'default';
                return (
                  <div
                    key={`${renderIdx}-${String(value)}`}
                    className={`relative flex items-center justify-center border-b border-white/8 last:border-b-0 ${
                      isDetail ? 'h-10 px-4' : 'h-12 px-6'
                    } ${isEmptySlot ? 'bg-dark-900/20 text-slate-600' : cellStyles[state]}`}
                    title={isEmptySlot ? 'Empty slot' : `stack[${stackIdx}] = ${value}`}
                  >
                    {isEmptySlot ? (
                      <span className="font-mono text-xs">·</span>
                    ) : (
                      <motion.span layout className={`font-mono font-semibold ${isDetail ? 'text-sm' : 'text-base'}`}>
                        {String(value)}
                      </motion.span>
                    )}
                    {stackIdx === stack.length - 1 && stack.length > 0 && !isEmptySlot && (
                      <span className="absolute right-2 text-[9px] uppercase tracking-[0.15em] text-neon-blue">top</span>
                    )}
                  </div>
                );
              })
            )}
          </div>
          <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">BOTTOM</div>
        </div>
        <div className="panel-muted mt-6 rounded-xl px-3 py-2 text-xs text-slate-300">
          <div>Size: <span className="font-mono text-neon-green">{stack.length}</span></div>
          {typeof capacity === 'number' && <div>Capacity: <span className="font-mono text-neon-orange">{capacity}</span></div>}
          <div>TOP index: <span className="font-mono text-neon-blue">{stack.length - 1}</span></div>
        </div>
      </div>
    </div>
  );
};

export default StackCanvas;
