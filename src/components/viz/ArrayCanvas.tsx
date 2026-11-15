import React from 'react';
import { motion } from 'framer-motion';
import type { AuxArray, CellState, VizPointer } from '../../lib/viz/types';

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

const barStyles: Record<CellState, string> = {
  default: 'bg-white/5',
  active: 'bg-neon-blue/20',
  compare: 'bg-neon-blue/20',
  swap: 'bg-neon-orange/25',
  sorted: 'bg-neon-green/20',
  pivot: 'bg-neon-orange/25',
  found: 'bg-neon-green/30',
  eliminated: 'bg-transparent',
  window: 'bg-neon-blue/10',
  min: 'bg-neon-green/20',
  key: 'bg-neon-orange/20',
  visited: 'bg-white/5',
};

const pointerStyles: Record<NonNullable<VizPointer['tone']>, string> = {
  blue: 'border-neon-blue/40 bg-neon-blue/10 text-neon-blue',
  green: 'border-neon-green/40 bg-neon-green/10 text-neon-green',
  orange: 'border-neon-orange/40 bg-neon-orange/10 text-neon-orange',
  red: 'border-red-400/40 bg-red-400/10 text-red-300',
};

interface ArrayCanvasProps {
  array: number[];
  states?: CellState[];
  pointers?: VizPointer[];
  aux?: AuxArray[];
  size?: 'default' | 'detail';
}

const ArrayCanvas: React.FC<ArrayCanvasProps> = ({ array, states, pointers = [], aux = [], size = 'default' }) => {
  const isDetail = size === 'detail';
  if (array.length === 0) {
    return (
      <div className="panel-muted rounded-2xl px-5 py-8 text-center text-sm text-slate-400">
        The array is empty.
      </div>
    );
  }

  const maximum = Math.max(...array.map((value) => Math.abs(value)), 1);
  const pointersByIndex = new Map<number, VizPointer[]>();
  pointers.forEach((item) => {
    const key = Number.isFinite(item.index) ? item.index : -1;
    if (key < 0 || key >= array.length) return;
    const existing = pointersByIndex.get(key) ?? [];
    existing.push(item);
    pointersByIndex.set(key, existing);
  });

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto pb-2">
        <div className="flex min-w-max items-end gap-2">
          {array.map((value, index) => {
            const state = states?.[index] ?? 'default';
            const ratio = Math.max(0.08, Math.min(1, Math.abs(value) / maximum));
            const cellPointers = pointersByIndex.get(index) ?? [];

            return (
              <div key={index} className="flex flex-col items-center gap-1.5">
                <div className="flex min-h-[26px] flex-col items-center justify-end gap-1">
                  {cellPointers.map((item, pointerIndex) => (
                    <span
                      key={`${item.label}-${pointerIndex}`}
                      className={`rounded-md border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                        pointerStyles[item.tone ?? 'blue']
                      }`}
                    >
                      {item.label}
                    </span>
                  ))}
                </div>

                <motion.div
                  layout
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className={`relative flex items-center justify-center overflow-hidden rounded-xl border transition-colors duration-200 ${
                    isDetail ? 'h-20 w-16 rounded-2xl' : 'h-16 w-14'
                  } ${cellStyles[state]}`}
                  title={`index ${index}, value ${value}`}
                >
                  <div
                    className={`absolute inset-x-0 bottom-0 transition-all duration-300 ${barStyles[state]}`}
                    style={{ height: `${ratio * 100}%` }}
                  />
                  <span className={`relative z-10 font-mono font-semibold ${isDetail ? 'text-xl' : 'text-base'}`}>
                    {value}
                  </span>
                </motion.div>

                <span
                  className={`font-medium uppercase tracking-widest text-slate-500 ${
                    isDetail ? 'text-[11px]' : 'text-[10px]'
                  }`}
                >
                  [{index}]
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {aux.length > 0 && (
        <div className="space-y-2 border-t border-white/8 pt-3">
          {aux.map((item) => (
            <div key={item.label} className="flex flex-wrap items-center gap-2 text-xs">
              <span className="min-w-[92px] uppercase tracking-wider text-slate-500">{item.label}</span>
              <div className="flex flex-wrap gap-1.5">
                {item.values.length === 0 ? (
                  <span className="text-slate-600">empty</span>
                ) : (
                  item.values.map((value, index) => (
                    <span
                      key={`${item.label}-${index}`}
                      className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-slate-200"
                    >
                      {value}
                    </span>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ArrayCanvas;
