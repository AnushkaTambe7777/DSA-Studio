import React from 'react';
import type { CellState, VizPointer } from '../../lib/viz/types';

const cellStyles: Record<CellState, string> = {
  default: 'border-white/10 bg-dark-800/60 text-slate-100',
  active: 'border-neon-blue bg-neon-blue/15 text-white shadow-[0_0_18px_rgba(56,189,248,0.22)]',
  compare: 'border-neon-blue/70 bg-neon-blue/10 text-neon-blue',
  swap: 'border-neon-orange bg-neon-orange/15 text-neon-orange',
  sorted: 'border-neon-green/50 bg-neon-green/10 text-neon-green',
  pivot: 'border-neon-orange bg-neon-orange/20 text-neon-orange ring-1 ring-neon-orange/40',
  found: 'border-neon-green bg-neon-green/20 text-neon-green shadow-[0_0_20px_rgba(74,222,128,0.24)]',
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

interface IterationArrayProps {
  array: number[];
  states?: CellState[];
  pointers?: VizPointer[];
}

const IterationArray: React.FC<IterationArrayProps> = ({ array, states, pointers = [] }) => {
  if (array.length === 0) {
    return <span className="text-xs text-slate-500">Empty array</span>;
  }

  const dense = array.length > 14;
  const maximum = Math.max(...array.map((value) => Math.abs(value)), 1);
  const pointersByIndex = new Map<number, VizPointer[]>();
  pointers.forEach((item) => {
    if (!Number.isFinite(item.index) || item.index < 0 || item.index >= array.length) return;
    const existing = pointersByIndex.get(item.index) ?? [];
    existing.push(item);
    pointersByIndex.set(item.index, existing);
  });

  return (
    <div className="overflow-x-auto pb-1">
      <div className={`flex min-w-max items-end ${dense ? 'gap-1' : 'gap-1.5 sm:gap-2'}`}>
        {array.map((value, index) => {
          const state = states?.[index] ?? 'default';
          const ratio = Math.max(0.08, Math.min(1, Math.abs(value) / maximum));
          const cellPointers = pointersByIndex.get(index) ?? [];

          return (
            <div key={index} className="flex flex-col items-center gap-1">
              <div className="flex min-h-[16px] max-w-[72px] flex-wrap items-end justify-center gap-0.5">
                {cellPointers.map((item, pointerIndex) => (
                  <span
                    key={`${item.label}-${pointerIndex}`}
                    className={`rounded border px-1 py-0.5 text-[8px] font-semibold uppercase leading-none tracking-wider ${
                      pointerStyles[item.tone ?? 'blue']
                    }`}
                    title={`${item.label} = ${item.index}`}
                  >
                    {item.label}
                  </span>
                ))}
              </div>

              <div
                className={`relative flex items-center justify-center overflow-hidden rounded-lg border transition-colors duration-200 ${
                  dense ? 'h-8 w-7' : 'h-9 w-8 sm:h-10 sm:w-9'
                } ${cellStyles[state]}`}
                title={`index ${index}, value ${value}`}
              >
                <div
                  className={`absolute inset-x-0 bottom-0 transition-all duration-300 ${barStyles[state]}`}
                  style={{ height: `${ratio * 100}%` }}
                />
                <span className={`relative z-10 font-mono font-semibold ${dense ? 'text-[10px]' : 'text-[11px] sm:text-sm'}`}>
                  {value}
                </span>
              </div>

              <span className={`font-mono text-slate-500 ${dense ? 'text-[8px]' : 'text-[9px]'}`}>[{index}]</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default IterationArray;
