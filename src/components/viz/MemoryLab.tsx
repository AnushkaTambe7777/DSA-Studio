import React, { useState } from 'react';
import { motion } from 'framer-motion';

const formatHex = (value: number): string =>
  `0x${Math.max(0, Math.trunc(value)).toString(16).toUpperCase().padStart(4, '0')}`;

const MemoryLab: React.FC = () => {
  const [array] = useState([12, 7, 25, 3, 18, 42]);
  const [base, setBase] = useState(4096);
  const [elementSize, setElementSize] = useState(4);
  const [index, setIndex] = useState(0);

  const [matrix] = useState([
    [10, 20, 30, 40],
    [50, 60, 70, 80],
    [90, 100, 110, 120],
  ]);
  const [row, setRow] = useState(1);
  const [col, setCol] = useState(2);
  const cols = matrix[0].length;

  const selectedAddress = base + index * elementSize;
  const matrixAddress = base + (row * cols + col) * elementSize;
  const flatOffset = row * cols + col;

  return (
    <div className="space-y-6">
      <section className="panel rounded-3xl p-5 lg:p-7">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neon-blue">Memory Explorer</p>
            <h3 className="mt-2 text-2xl font-semibold text-white">One-Dimensional Array Addressing</h3>
            <p className="subtle-text mt-2 max-w-2xl text-sm leading-6">
              Every slot occupies the same number of bytes. Change the base address, element size, or selected
              index and watch the computed address move.
            </p>
          </div>
          <div className="panel-muted glow-blue rounded-2xl px-4 py-3">
            <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500">Selected Address</p>
            <p className="mt-1 font-mono text-xl font-semibold text-neon-blue">{formatHex(selectedAddress)}</p>
            <p className="text-xs text-slate-400">{selectedAddress} in decimal</p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <label className="flex flex-col gap-1 text-[10px] uppercase tracking-[0.2em] text-slate-500">
            Base address (decimal)
            <input
              type="number"
              min={0}
              step={4}
              value={base}
              onChange={(event) => setBase(Math.max(0, Math.trunc(Number(event.target.value) || 0)))}
              className="rounded-xl border border-white/10 bg-dark-950/70 px-3 py-2 font-mono text-sm text-slate-100 outline-none focus:border-neon-blue/50"
              aria-label="Base address"
            />
          </label>

          <label className="flex flex-col gap-1 text-[10px] uppercase tracking-[0.2em] text-slate-500">
            Size of each element
            <select
              value={elementSize}
              onChange={(event) => setElementSize(Number(event.target.value))}
              className="rounded-xl border border-white/10 bg-dark-950/70 px-3 py-2 text-sm text-slate-100 outline-none focus:border-neon-blue/50"
              aria-label="Element size in bytes"
            >
              <option value={1}>1 byte (char)</option>
              <option value={2}>2 bytes (short)</option>
              <option value={4}>4 bytes (int)</option>
              <option value={8}>8 bytes (long / double)</option>
            </select>
          </label>

          <label className="flex flex-col gap-1 text-[10px] uppercase tracking-[0.2em] text-slate-500">
            Index A[{index}]
            <input
              type="range"
              min={0}
              max={array.length - 1}
              step={1}
              value={index}
              onChange={(event) => setIndex(Number(event.target.value))}
              className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-neon-blue"
              aria-label="Array index"
            />
          </label>
        </div>

        <div className="code-shell mt-5 rounded-2xl p-4 font-mono text-sm leading-7 text-slate-200">
          <p className="text-slate-500">// index-based addressing</p>
          <p>
            Address(A[{index}]) = <span className="text-neon-blue">base</span> + (i ×{' '}
            <span className="text-neon-green">size</span>)
          </p>
          <p>
            Address(A[{index}]) = {base} + ({index} × {elementSize}) ={' '}
            <span className="text-neon-orange">{selectedAddress}</span> ({formatHex(selectedAddress)})
          </p>
        </div>

        <div className="mt-6">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">Memory street</p>
            <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
              Base signpost <span className="font-mono text-neon-blue">{formatHex(base)}</span>
            </p>
          </div>

          <div className="overflow-x-auto pb-2 pt-7">
            <div className="inline-flex min-w-max items-stretch gap-2">
              {array.map((value, position) => {
                const address = base + position * elementSize;
                const selected = position === index;
                return (
                  <button
                    type="button"
                    key={position}
                    onClick={() => setIndex(position)}
                    className={`relative w-[112px] rounded-2xl border px-3 pb-3 pt-8 text-center transition-colors ${
                      selected
                        ? 'border-neon-blue/60 bg-neon-blue/12 shadow-[0_0_24px_rgba(56,189,248,0.18)]'
                        : 'border-white/10 bg-dark-900/70 hover:border-white/20 hover:bg-white/5'
                    }`}
                    aria-label={`Select index ${position}`}
                    aria-pressed={selected}
                  >
                    {selected && (
                      <motion.span
                        layoutId="memory-cursor"
                        className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-neon-blue px-2 py-0.5 text-[9px] font-semibold text-dark-950"
                      >
                        A[{position}] ▼
                      </motion.span>
                    )}

                    <span
                      className={`absolute left-2 top-2 rounded-md px-1.5 py-0.5 font-mono text-[9px] ${
                        selected ? 'bg-neon-blue/15 text-neon-blue' : 'bg-white/5 text-slate-500'
                      }`}
                    >
                      {formatHex(address)}
                    </span>

                    <p className={`text-[10px] uppercase tracking-widest ${selected ? 'text-neon-blue' : 'text-slate-500'}`}>
                      A[{position}]
                    </p>
                    <p className={`mt-1 font-mono text-xl font-semibold ${selected ? 'text-white' : 'text-slate-200'}`}>
                      {value}
                    </p>

                    <div className="mt-2 flex gap-0.5" aria-hidden="true">
                      {Array.from({ length: Math.min(elementSize, 8) }, (_, byte) => (
                        <span
                          key={byte}
                          className={`h-1.5 flex-1 rounded-sm ${selected ? 'bg-neon-blue/80' : 'bg-white/15'}`}
                        />
                      ))}
                    </div>
                    <p className="mt-1 text-[9px] uppercase tracking-wider text-slate-600">
                      {elementSize} byte{elementSize > 1 ? 's' : ''}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-2 flex items-center gap-2 overflow-hidden rounded-xl border border-white/8 bg-dark-950/50 px-3 py-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-neon-green" />
            <p className="truncate text-[10px] uppercase tracking-[0.18em] text-slate-500">
              One contiguous block · every neighbor sits exactly{' '}
              <span className="font-mono text-slate-300">{elementSize} bytes</span> away
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="panel-muted rounded-2xl p-4">
            <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500">Base</p>
            <p className="mt-1 font-mono text-sm text-neon-blue">{formatHex(base)}</p>
          </div>
          <div className="panel-muted rounded-2xl p-4">
            <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500">Selected bytes</p>
            <p className="mt-1 font-mono text-sm text-neon-green">
              {formatHex(selectedAddress)} – {formatHex(selectedAddress + elementSize - 1)}
            </p>
          </div>
          <div className="panel-muted rounded-2xl p-4">
            <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500">Offset from base</p>
            <p className="mt-1 font-mono text-sm text-neon-orange">+{index * elementSize} bytes</p>
          </div>
        </div>
      </section>

      <section className="panel rounded-3xl p-5 lg:p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neon-orange">Row-Major Order</p>
        <h3 className="mt-2 text-2xl font-semibold text-white">Two-Dimensional Array in Memory</h3>
        <p className="subtle-text mt-2 max-w-3xl text-sm leading-6">
          A matrix is stored as one flat block. Row-major order fills the first row left to right, then the
          second row, and so on. Click any cell to compute its address.
        </p>

        <div className="code-shell mt-4 rounded-2xl p-4 font-mono text-sm leading-7 text-slate-200">
          <p>
            Address(M[row][col]) = base + (row × columns + col) × size
          </p>
          <p>
            Address(M[{row}][{col}]) = {base} + ({row} × {cols} + {col}) × {elementSize} ={' '}
            <span className="text-neon-orange">{matrixAddress}</span> ({formatHex(matrixAddress)})
          </p>
        </div>

        <div className="mt-5 overflow-x-auto pb-2">
          <div
            className="inline-grid gap-1"
            style={{ gridTemplateColumns: `auto repeat(${cols}, minmax(76px, 1fr))` }}
          >
            <div />
            {Array.from({ length: cols }, (_, column) => (
              <div key={`head-${column}`} className="text-center text-[10px] uppercase tracking-widest text-slate-500">
                col {column}
              </div>
            ))}

            {matrix.map((matrixRow, rowIndex) => (
              <React.Fragment key={`row-${rowIndex}`}>
                <div className="flex items-center pr-2 text-[10px] uppercase tracking-widest text-slate-500">
                  row {rowIndex}
                </div>
                {matrixRow.map((value, columnIndex) => {
                  const address = base + (rowIndex * cols + columnIndex) * elementSize;
                  const selected = rowIndex === row && columnIndex === col;
                  return (
                    <button
                      type="button"
                      key={`cell-${rowIndex}-${columnIndex}`}
                      onClick={() => {
                        setRow(rowIndex);
                        setCol(columnIndex);
                      }}
                      className={`rounded-xl border px-2 py-3 text-center transition-colors ${
                        selected
                          ? 'border-neon-orange/60 bg-neon-orange/15'
                          : 'border-white/10 bg-dark-900/60 hover:border-white/20 hover:bg-white/5'
                      }`}
                    >
                      <p className="font-mono text-base font-semibold text-white">{value}</p>
                      <p className={`mt-1 text-[10px] ${selected ? 'text-neon-orange' : 'text-slate-500'}`}>
                        {formatHex(address)}
                      </p>
                      <p className="mt-0.5 text-[9px] uppercase tracking-wider text-slate-600">
                        [{rowIndex}][{columnIndex}]
                      </p>
                    </button>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">
              Flattened memory ribbon
            </p>
            <p className="rounded-full border border-neon-orange/30 bg-neon-orange/10 px-2.5 py-1 font-mono text-[10px] text-neon-orange">
              flat offset = {row} × {cols} + {col} = {flatOffset}
            </p>
          </div>

          <div className="mt-2 overflow-x-auto pb-2 pt-6">
            <div className="inline-flex min-w-max gap-1">
              {matrix.flat().map((value, flatIndex) => {
                const cellRow = Math.floor(flatIndex / cols);
                const cellCol = flatIndex % cols;
                const selected = flatIndex === flatOffset;
                const address = base + flatIndex * elementSize;
                return (
                  <button
                    type="button"
                    key={`flat-${flatIndex}`}
                    onClick={() => {
                      setRow(cellRow);
                      setCol(cellCol);
                    }}
                    className={`relative w-[64px] rounded-xl border px-1.5 pb-2 pt-5 text-center transition-colors ${
                      selected
                        ? 'border-neon-orange/60 bg-neon-orange/15'
                        : 'border-white/10 bg-dark-900/60 hover:border-white/20 hover:bg-white/5'
                    }`}
                    aria-label={`Select M[${cellRow}][${cellCol}] from flat slot ${flatIndex}`}
                    aria-pressed={selected}
                  >
                    {selected && (
                      <motion.span
                        layoutId="matrix-flat-cursor"
                        className="absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-neon-orange px-2 py-0.5 text-[9px] font-semibold text-dark-950"
                      >
                        M[{row}][{col}] ▼
                      </motion.span>
                    )}
                    <span className="absolute left-1.5 top-1.5 font-mono text-[9px] text-slate-600">{flatIndex}</span>
                    <p className="font-mono text-sm font-semibold text-white">{value}</p>
                    <p className={`mt-0.5 text-[8px] uppercase tracking-wider ${selected ? 'text-neon-orange' : 'text-slate-600'}`}>
                      [{cellRow}][{cellCol}]
                    </p>
                    <p className="mt-0.5 font-mono text-[8px] text-slate-500">{formatHex(address)}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-1 flex items-center gap-2 rounded-xl border border-white/8 bg-dark-950/50 px-3 py-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-neon-orange" />
            <p className="truncate text-[10px] uppercase tracking-[0.18em] text-slate-500">
              Rows are laid end to end · the next column advances{' '}
              <span className="font-mono text-slate-300">{elementSize} bytes</span>
            </p>
          </div>
        </div>

        <p className="mt-4 text-xs leading-5 text-slate-500">
          The flat order is M[0][0], M[0][1], … M[0][{cols - 1}], M[1][0], … Each step advances the address by{' '}
          {elementSize} byte{elementSize > 1 ? 's' : ''}.
        </p>
      </section>
    </div>
  );
};

export default MemoryLab;
