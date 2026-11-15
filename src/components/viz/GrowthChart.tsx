import React, { useState } from 'react';
import { motion } from 'framer-motion';

const sizes = [10, 1_000, 1_000_000] as const;

const formatCount = (value: number): string => {
  if (value >= 1_000_000_000_000) return `${(value / 1_000_000_000_000).toFixed(0)}T`;
  if (value >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(0)}B`;
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(0)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(0)}K`;
  return `${value}`;
};

const GrowthChart: React.FC = () => {
  const [n, setN] = useState<number>(1_000);

  const rows = [
    {
      label: 'O(log₂ n)',
      note: 'binary search',
      value: Math.max(1, Math.round(Math.log2(n))),
      tone: 'text-neon-green',
      bar: 'from-neon-green/80 to-neon-green/30',
    },
    {
      label: 'O(n)',
      note: 'single pass',
      value: n,
      tone: 'text-neon-blue',
      bar: 'from-neon-blue/80 to-neon-blue/30',
    },
    {
      label: 'O(n²)',
      note: 'nested pass',
      value: n * n,
      tone: 'text-neon-orange',
      bar: 'from-neon-orange/80 to-neon-orange/30',
    },
  ];

  const maxLog = Math.log10(n * n + 1);

  return (
    <div className="panel-muted rounded-3xl p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">Growth race</p>
          <h4 className="mt-1 text-lg font-semibold text-white">Work as the input grows</h4>
        </div>
        <div className="flex rounded-xl border border-white/10 bg-dark-950/60 p-1">
          {sizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => setN(size)}
              className={`rounded-lg px-2.5 py-1 text-[11px] transition-colors ${
                n === size ? 'bg-neon-blue/15 text-neon-blue' : 'text-slate-400 hover:text-white'
              }`}
              aria-pressed={n === size}
            >
              n = {formatCount(size)}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {rows.map((row) => {
          const width = Math.max(6, (Math.log10(row.value + 1) / maxLog) * 100);
          return (
            <div key={row.label}>
              <div className="flex items-baseline justify-between gap-2">
                <p className={`font-mono text-xs font-semibold ${row.tone}`}>{row.label}</p>
                <p className="font-mono text-xs text-slate-300">
                  {row.value.toLocaleString()} <span className="text-slate-600">ops</span>
                </p>
              </div>
              <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-white/5">
                <motion.div
                  className={`h-full rounded-full bg-gradient-to-r ${row.bar}`}
                  animate={{ width: `${width}%` }}
                  transition={{ type: 'spring', stiffness: 180, damping: 26 }}
                />
              </div>
              <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-slate-600">{row.note}</p>
            </div>
          );
        })}
      </div>

      <p className="mt-4 border-t border-white/8 pt-3 text-[10px] leading-4 text-slate-500">
        Bar widths use a logarithmic scale so all three growth rates stay visible. At n ={' '}
        {formatCount(n)}, O(n²) already performs {formatCount(n * n)} operations.
      </p>
    </div>
  );
};

export default GrowthChart;
