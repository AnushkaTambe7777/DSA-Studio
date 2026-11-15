import React, { useMemo, useState } from 'react';
import { usePlayback } from '../../hooks/usePlayback';
import Transport from './Transport';

type TraversalMode = 'row' | 'column';

interface MatrixStep {
  row: number;
  col: number;
  visited: string[];
  message: string;
}

const matrix = [
  [10, 20, 30, 40],
  [50, 60, 70, 80],
  [90, 100, 110, 120],
];

const MatrixTraversalLab: React.FC = () => {
  const [mode, setMode] = useState<TraversalMode>('row');
  const [speed, setSpeed] = useState(3);
  const base = 4096;
  const elementSize = 4;
  const cols = matrix[0].length;

  const steps = useMemo<MatrixStep[]>(() => {
    const list: MatrixStep[] = [];
    const visited: string[] = [];

    if (mode === 'row') {
      for (let row = 0; row < matrix.length; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const address = base + (row * cols + col) * elementSize;
          visited.push(`${row}-${col}`);
          list.push({
            row,
            col,
            visited: [...visited],
            message: `Visit M[${row}][${col}] = ${matrix[row][col]} at address ${address}. Row-major order scans the entire row before moving down.`,
          });
        }
      }
    } else {
      for (let col = 0; col < cols; col += 1) {
        for (let row = 0; row < matrix.length; row += 1) {
          const address = base + (row * cols + col) * elementSize;
          visited.push(`${row}-${col}`);
          list.push({
            row,
            col,
            visited: [...visited],
            message: `Visit M[${row}][${col}] = ${matrix[row][col]} at address ${address}. Column-wise traversal moves down one column, so consecutive visits are ${cols} slots apart in row-major memory.`,
          });
        }
      }
    }

    return list;
  }, [mode, cols]);

  const playback = usePlayback(steps.length, speed);
  const step = steps[playback.index] ?? steps[0];
  const currentAddress = base + (step.row * cols + step.col) * elementSize;

  return (
    <section className="panel rounded-3xl p-5 lg:p-7">
      <div className="flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neon-green">Matrix Visualizer</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">Row-Wise vs Column-Wise Traversal</h3>
          <p className="subtle-text mt-2 max-w-2xl text-sm leading-6">
            Both traversals visit every element once, but they move through memory differently.
          </p>
        </div>

        <div className="flex gap-2">
          {(['row', 'column'] as TraversalMode[]).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                setMode(option);
                playback.reset();
              }}
              className={`rounded-xl border px-3 py-2 text-sm capitalize transition-colors ${
                mode === option
                  ? 'border-neon-green/40 bg-neon-green/10 text-neon-green'
                  : 'border-white/10 bg-white/5 text-slate-300 hover:text-white'
              }`}
            >
              {option}-wise
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-white/8 bg-dark-900/50 p-4" aria-live="polite">
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-full border border-neon-green/25 bg-neon-green/10 px-3 py-1 text-neon-green">
            Current: M[{step.row}][{step.col}] = {matrix[step.row][step.col]}
          </span>
          <span className="rounded-full border border-neon-blue/25 bg-neon-blue/10 px-3 py-1 text-neon-blue">
            Address: {currentAddress}
          </span>
          <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-slate-300">
            Visited: {playback.index + 1} / {steps.length}
          </span>
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-200">{step.message}</p>
      </div>

      <div className="mt-5 overflow-x-auto pb-2">
        <div
          className="inline-grid gap-1.5"
          style={{ gridTemplateColumns: `auto repeat(${cols}, minmax(68px, 1fr))` }}
        >
          <div />
          {Array.from({ length: cols }, (_, col) => (
            <div key={`head-${col}`} className="text-center text-[10px] uppercase tracking-widest text-slate-500">
              col {col}
            </div>
          ))}

          {matrix.map((row, rowIndex) => (
            <React.Fragment key={`row-${rowIndex}`}>
              <div className="flex items-center pr-2 text-[10px] uppercase tracking-widest text-slate-500">
                row {rowIndex}
              </div>
              {row.map((value, colIndex) => {
                const key = `${rowIndex}-${colIndex}`;
                const isCurrent = step.row === rowIndex && step.col === colIndex;
                const isVisited = step.visited.includes(key);
                return (
                  <div
                    key={key}
                    className={`rounded-xl border px-2 py-3 text-center transition-all duration-200 ${
                      isCurrent
                        ? 'border-neon-blue bg-neon-blue/15 shadow-[0_0_20px_rgba(56,189,248,0.22)]'
                        : isVisited
                          ? 'border-neon-green/30 bg-neon-green/8'
                          : 'border-white/10 bg-dark-900/60'
                    }`}
                  >
                    <p
                      className={`font-mono text-base font-semibold ${
                        isCurrent ? 'text-neon-blue' : isVisited ? 'text-neon-green' : 'text-slate-300'
                      }`}
                    >
                      {value}
                    </p>
                    <p className="mt-0.5 text-[9px] uppercase tracking-wider text-slate-600">
                      [{rowIndex}][{colIndex}]
                    </p>
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <Transport
          index={playback.index}
          total={steps.length}
          playing={playback.playing}
          speed={speed}
          onTogglePlay={playback.toggle}
          onNext={playback.next}
          onPrevious={playback.previous}
          onReset={playback.reset}
          onSpeedChange={setSpeed}
        />
      </div>
    </section>
  );
};

export default MatrixTraversalLab;
