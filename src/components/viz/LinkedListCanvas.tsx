import React from 'react';
import type { CellState, VizPointer } from '../../lib/viz/types';

const barStyles: Record<string, string> = {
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

interface LinkedListCanvasProps {
  array: number[];
  states?: CellState[];
  pointers?: VizPointer[];
}

const LinkedListCanvas: React.FC<LinkedListCanvasProps> = ({ array, states, pointers = [] }) => {
  if (array.length === 0) {
    return <span className="text-xs text-slate-500">Empty list</span>;
  }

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
      <div className="flex min-w-max items-end gap-1.5 sm:gap-2">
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
                className={`relative flex items-center justify-center overflow-hidden rounded-lg border transition-colors duration-200 h-6 sm:h-8 bg-dark-800/60 ${barStyles[state]}`}
                title={`index ${index}, value ${value}`}
              >
                <div
                  className={`absolute inset-x-0 bottom-0 transition-all duration-300 ${barStyles[state]}`}
                  style={{ width: `${ratio * 100}%` }}
                />
                <span className={`relative z-10 font-mono font-semibold text-[10px] sm:text-sm ml-1 ${value >= 0 ? 'text-neon-blue' : 'text-neon-orange'}`}>
                  {value}
                </span>
              </div>

              <span className={`font-mono text-slate-500 text-[8px]`}>[${index}]</span>

              {index < array.length - 1 && (
                <div
                  className={`flex items-center justify-center gap-2 mt-1 text-xs ${pointerStyles.blue}`}
                  title="next pointer"
                >
                  →
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LinkedListCanvas;