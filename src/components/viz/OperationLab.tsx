import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { formatArrayInput, parseArrayInput, randomArray } from '../../lib/viz/helpers';
import { buildOperationSteps, type ArrayOperation } from '../../lib/viz/operations';
import { usePlayback } from '../../hooks/usePlayback';
import ArrayCanvas from './ArrayCanvas';
import Transport from './Transport';

const operations: { id: ArrayOperation; label: string; hint: string }[] = [
  { id: 'traverse', label: 'Traversal', hint: 'Visit every element once' },
  { id: 'access', label: 'Access', hint: 'Read one index directly' },
  { id: 'update', label: 'Update', hint: 'Overwrite one index' },
  { id: 'insert', label: 'Insert', hint: 'Shift right, then write' },
  { id: 'delete', label: 'Delete', hint: 'Remove, then shift left' },
];

interface OperationLabProps {
  initialArray?: number[];
}

const OperationLab: React.FC<OperationLabProps> = ({ initialArray = [14, 9, 27, 5, 31, 18] }) => {
  const [operation, setOperation] = useState<ArrayOperation>('traverse');
  const [array, setArray] = useState<number[]>(initialArray);
  const [index, setIndex] = useState(2);
  const [value, setValue] = useState(99);
  const [draftArray, setDraftArray] = useState(formatArrayInput(initialArray));
  const [draftIndex, setDraftIndex] = useState('2');
  const [draftValue, setDraftValue] = useState('99');
  const [speed, setSpeed] = useState(3);

  const steps = useMemo(
    () => buildOperationSteps(operation, array, index, value),
    [operation, array, index, value],
  );

  const playback = usePlayback(steps.length, speed);
  const step = steps[playback.index] ?? steps[steps.length - 1];
  const activeOperation = operations.find((item) => item.id === operation) ?? operations[0];
  const needsValue = operation === 'insert' || operation === 'update';

  const apply = () => {
    const parsedArray = parseArrayInput(draftArray, array);
    const parsedIndex = Number(draftIndex);
    const parsedValue = Number(draftValue);
    setArray(parsedArray);
    setDraftArray(formatArrayInput(parsedArray));
    if (Number.isFinite(parsedIndex)) setIndex(Math.trunc(parsedIndex));
    if (Number.isFinite(parsedValue)) setValue(Math.trunc(parsedValue));
    playback.reset();
  };

  const randomize = () => {
    const nextArray = randomArray(6, 5, 60);
    setArray(nextArray);
    setDraftArray(formatArrayInput(nextArray));
    setIndex(2);
    setDraftIndex('2');
    playback.reset();
  };

  return (
    <section className="panel rounded-3xl p-5 lg:p-7">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neon-green">Operation Lab</p>
      <h3 className="mt-2 text-2xl font-semibold text-white">Array Operations, Step by Step</h3>
      <p className="subtle-text mt-2 max-w-3xl text-sm leading-6">
        Pick an operation, choose an index and value, then scrub through exactly what the computer does to memory.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {operations.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setOperation(item.id);
              playback.reset();
            }}
            className={`rounded-xl border px-3 py-2 text-sm transition-colors ${
              operation === item.id
                ? 'border-neon-green/40 bg-neon-green/10 text-neon-green'
                : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:text-white'
            }`}
            title={item.hint}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs text-slate-500">{activeOperation.hint}</p>

      <div className="mt-4 grid gap-3 rounded-2xl border border-white/8 bg-dark-950/40 p-4 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex min-w-[220px] flex-1 flex-col gap-1 text-[10px] uppercase tracking-[0.2em] text-slate-500">
            Array
            <input
              value={draftArray}
              onChange={(event) => setDraftArray(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') apply();
              }}
              spellCheck={false}
              className="rounded-xl border border-white/10 bg-dark-950/70 px-3 py-2 font-mono text-sm text-slate-100 outline-none focus:border-neon-blue/50"
              aria-label="Custom array"
            />
          </label>
          <label className="flex w-24 flex-col gap-1 text-[10px] uppercase tracking-[0.2em] text-slate-500">
            Index
            <input
              value={draftIndex}
              onChange={(event) => setDraftIndex(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') apply();
              }}
              inputMode="numeric"
              className="rounded-xl border border-white/10 bg-dark-950/70 px-3 py-2 font-mono text-sm text-slate-100 outline-none focus:border-neon-orange/50"
              aria-label="Index"
            />
          </label>
          <label
            className={`flex w-24 flex-col gap-1 text-[10px] uppercase tracking-[0.2em] ${
              needsValue ? 'text-slate-500' : 'text-slate-700'
            }`}
          >
            Value
            <input
              value={draftValue}
              onChange={(event) => setDraftValue(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') apply();
              }}
              disabled={!needsValue}
              inputMode="numeric"
              className="rounded-xl border border-white/10 bg-dark-950/70 px-3 py-2 font-mono text-sm text-slate-100 outline-none focus:border-neon-green/50 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Value"
            />
          </label>
        </div>

        <div className="flex items-center gap-2">
          <button type="button" onClick={apply} className="control-button rounded-xl px-4 py-2 text-sm text-white">
            Apply
          </button>
          <button type="button" onClick={randomize} className="control-button rounded-xl px-4 py-2 text-sm text-white">
            ⟳ Random
          </button>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-white/8 bg-dark-900/50 p-4" aria-live="polite">
        <div className="flex flex-wrap gap-2">
          {(step.comparisons ?? 0) > 0 && (
            <span className="rounded-full border border-neon-blue/25 bg-neon-blue/10 px-3 py-1 text-xs text-neon-blue">
              Reads / comparisons: {step.comparisons}
            </span>
          )}
          {(step.swaps ?? 0) > 0 && (
            <span className="rounded-full border border-neon-orange/25 bg-neon-orange/10 px-3 py-1 text-xs text-neon-orange">
              Writes / shifts: {step.swaps}
            </span>
          )}
          {step.done && (
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-300">
              Operation complete
            </span>
          )}
        </div>
        <motion.p
          key={`${operation}-${playback.index}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
          className="mt-3 text-sm leading-6 text-slate-200"
        >
          {step.message}
        </motion.p>
      </div>

      <div className="mt-5">
        <ArrayCanvas array={step.array ?? []} states={step.states} pointers={step.pointers} />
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

export default OperationLab;
