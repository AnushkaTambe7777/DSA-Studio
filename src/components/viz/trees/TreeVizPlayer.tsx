import React, { useEffect, useMemo, useState } from 'react';
import { Maximize2, RotateCcw, Shuffle } from 'lucide-react';
import { motion } from 'framer-motion';
import type { TreeAlgorithmId, TreeData, TreeVizStep } from '../../../lib/viz/trees/types';
import {
  buildTreeSteps,
  getTreeMeta,
  layoutTree,
  parseTreeInput,
  treeSummary,
} from '../../../lib/viz/trees';
import { usePlayback } from '../../../hooks/usePlayback';
import TreeCanvas from './TreeCanvas';
import TreeContextPanel from './TreeContextPanel';
import DetailedTreeOverlay from './DetailedTreeOverlay';
import Transport from '../Transport';

const accentText = { blue: 'text-neon-blue', green: 'text-neon-green', orange: 'text-neon-orange' } as const;

const legendItems = [
  { label: 'Unvisited', className: 'border-slate-600 bg-dark-950' },
  { label: 'Active', className: 'border-neon-blue bg-neon-blue/20' },
  { label: 'Visited', className: 'border-neon-green bg-neon-green/15' },
  { label: 'Candidate', className: 'border-neon-orange bg-neon-orange/15' },
  { label: 'Rejected', className: 'border-red-400 bg-red-400/15' },
];

const inputClass =
  'min-w-0 rounded-xl border border-white/10 bg-dark-950/70 px-3 py-2 font-mono text-xs text-slate-100 outline-none transition-colors focus:border-neon-blue/50';
const selectClass =
  'rounded-xl border border-white/10 bg-dark-950/70 px-2.5 py-2 text-xs text-slate-100 outline-none transition-colors focus:border-neon-blue/50';

const emptyStep = (tree: TreeData, message: string): TreeVizStep => ({
  tree,
  positions: layoutTree(tree),
  nodeStates: Object.fromEntries(tree.nodes.map((node) => [node.id, 'neutral' as const])),
  edgeStates: Object.fromEntries(tree.edges.map((edge) => [edge.id, 'normal' as const])),
  nodeLabels: {},
  nodeGroups: {},
  visited: [],
  queue: [],
  stack: [],
  order: [],
  panels: [],
  operation: 'Cannot run',
  message,
  stats: [],
  inputSummary: treeSummary(tree),
  done: true,
  found: false,
});

interface TreeVizPlayerProps {
  algorithmId: TreeAlgorithmId;
  title?: string;
  description?: string;
  note?: string;
  accent?: keyof typeof accentText;
  initialInput?: string;
  initialTarget?: string;
  initialSource?: string;
  initialDestination?: string;
}

const TreeVizPlayer: React.FC<TreeVizPlayerProps> = ({
  algorithmId,
  title,
  description,
  note,
  accent = 'blue',
  initialInput,
  initialTarget,
  initialSource,
  initialDestination,
}) => {
  const meta = getTreeMeta(algorithmId);
  const defaultInput = initialInput ?? meta.defaultInput;
  const [input, setInput] = useState(defaultInput);
  const [draft, setDraft] = useState(defaultInput);
  const [inputError, setInputError] = useState('');
  const [target, setTarget] = useState(initialTarget ?? meta.defaultTarget ?? '');
  const [source, setSource] = useState(initialSource ?? meta.defaultSource ?? '');
  const [destination, setDestination] = useState(initialDestination ?? meta.defaultDestination ?? '');
  const [selectedNode, setSelectedNode] = useState<string | undefined>();
  const [speed, setSpeed] = useState(3);
  const [detailOpen, setDetailOpen] = useState(false);

  const parsedTree = useMemo(() => parseTreeInput(input, meta.defaultLayout), [input, meta.defaultLayout]);
  const nodeOptions = useMemo(() => {
    const labels = parsedTree.nodes.map((node) => node.label);
    return Array.from(new Set(labels));
  }, [parsedTree]);

  useEffect(() => {
    if (nodeOptions.length === 0) return;
    if (!nodeOptions.includes(source)) setSource(nodeOptions[0]);
    if (!nodeOptions.includes(destination)) setDestination(nodeOptions[nodeOptions.length - 1]);
    if (selectedNode && !parsedTree.nodes.some((node) => node.id === selectedNode)) setSelectedNode(undefined);
  }, [destination, nodeOptions, parsedTree.nodes, selectedNode, source]);

  const validationError = useMemo(() => {
    if (!input.trim()) return 'Enter values to build the tree.';
    if (algorithmId === 'trie') {
      return input.split(/[,\s]+/).filter(Boolean).length === 0 ? 'Enter at least one word.' : '';
    }
    if (algorithmId === 'segment-tree' || algorithmId === 'fenwick-tree') {
      return input.split(/[,\s]+/).filter((token) => token && token.toLowerCase() !== 'null').length === 0
        ? 'Enter at least one array value.'
        : '';
    }
    const tree = parseTreeInput(input, meta.defaultLayout);
    if (tree.nodes.length === 0) return 'Add at least one node, for example: 8, 4, 12.';
    if (meta.requiresSource && !nodeOptions.includes(source)) return 'Choose a source node that exists in the tree.';
    if (meta.requiresDestination && !nodeOptions.includes(destination)) return 'Choose a destination node that exists in the tree.';
    if (meta.requiresTarget && !target.trim()) return `Enter a ${meta.targetLabel ?? 'target'} value.`;
    return '';
  }, [algorithmId, destination, input, meta, nodeOptions, source, target]);

  const steps = useMemo(() => {
    if (validationError) return [emptyStep(parsedTree, validationError)];
    try {
      const built = buildTreeSteps(algorithmId, input, { target, source, destination });
      return built.length ? built : [emptyStep(parsedTree, 'No execution steps were generated for this tree.')];
    } catch {
      return [emptyStep(parsedTree, 'Could not build execution steps. Check the tree input.')];
    }
  }, [algorithmId, destination, input, parsedTree, source, target, validationError]);

  const playback = usePlayback(steps.length, speed);
  const step = steps[playback.index] ?? steps[steps.length - 1];

  const resetPlayback = () => playback.reset();

  const applyInput = () => {
    if (!draft.trim()) {
      setInputError('Enter values to build the tree.');
      return;
    }
    setInputError('');
    setInput(draft);
    setSelectedNode(undefined);
    resetPlayback();
  };

  const resetTree = () => {
    setInput(defaultInput);
    setDraft(defaultInput);
    setTarget(initialTarget ?? meta.defaultTarget ?? '');
    setSource(initialSource ?? meta.defaultSource ?? '');
    setDestination(initialDestination ?? meta.defaultDestination ?? '');
    setInputError('');
    setSelectedNode(undefined);
    resetPlayback();
  };

  const randomize = () => {
    const values = Array.from({ length: 7 }, () => Math.floor(Math.random() * 80) + 5);
    const serialized = values.join(', ');
    setInput(serialized);
    setDraft(serialized);
    setInputError('');
    setSelectedNode(undefined);
    resetPlayback();
  };

  const openDetailed = () => {
    playback.pause();
    setDetailOpen(true);
  };

  return (
    <section className="panel rounded-3xl p-4 lg:p-5">
      <div className="flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className={`text-xs font-semibold uppercase tracking-[0.3em] ${accentText[accent]}`}>Live tree</p>
          <h3 className="mt-1 text-xl font-semibold text-white">{title ?? meta.title}</h3>
          {(description ?? meta.summary) && <p className="subtle-text mt-1 max-w-3xl text-xs leading-5 line-clamp-2">{description ?? meta.summary}</p>}
        </div>
        <button
          type="button"
          onClick={openDetailed}
          className="control-button flex items-center gap-2 rounded-2xl border-neon-blue/35 px-4 py-2.5 text-sm font-semibold text-white"
          aria-label={`Visualize ${title ?? meta.title} in detail`}
        >
          <Maximize2 size={16} className="text-neon-blue" /> Visualize in Detail
        </button>
      </div>

      <div className="mt-3 rounded-2xl border border-white/8 bg-dark-950/40 p-3">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
          <label className="shrink-0 text-[10px] uppercase tracking-[0.18em] text-slate-500" htmlFor={`${algorithmId}-tree-input`}>
            {meta.inputLabel ?? 'Tree input'}
          </label>
          <input
            id={`${algorithmId}-tree-input`}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') applyInput();
            }}
            spellCheck={false}
            className={`${inputClass} flex-1`}
            aria-label="Tree input. Use level-order values separated by commas. Use null for a missing binary child."
          />
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={applyInput} className="control-button rounded-xl px-3 py-2 text-xs font-semibold text-white">Apply</button>
            <button type="button" onClick={randomize} className="control-button flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs text-white"><Shuffle size={13} /> Random</button>
            <button type="button" onClick={resetTree} className="control-button flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs text-white"><RotateCcw size={13} /> Reset</button>
          </div>
        </div>
        <p className="mt-1.5 text-[10px] leading-4 text-slate-500">
          {meta.inputHint ?? <>Syntax: <span className="font-mono text-slate-400">8, 4, 12, null, 6</span> is level order. Use <span className="font-mono text-slate-400">A(B,C)</span> for an N-ary tree.</>}
        </p>
        {inputError && <p className="mt-1.5 text-[11px] text-red-300">{inputError}</p>}
        {validationError && input !== draft && <p className="mt-1.5 text-[11px] text-neon-orange">Apply the draft to rebuild the tree.</p>}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 rounded-2xl border border-white/8 bg-dark-950/30 p-2.5">
        <span className="text-[10px] uppercase tracking-[0.16em] text-slate-500">Parameters</span>
        {meta.requiresTarget && (
          <label className="flex items-center gap-1.5 text-[10px] text-slate-400">
            {meta.targetLabel ?? 'Target'}
            <input
              value={target}
              onChange={(event) => {
                setTarget(event.target.value);
                resetPlayback();
              }}
              className={`${inputClass} w-28`}
              aria-label={meta.targetLabel ?? 'Target'}
            />
          </label>
        )}
        {meta.requiresSource && (
          <label className="flex items-center gap-1.5 text-[10px] text-slate-400">
            Source
            <select value={source} onChange={(event) => { setSource(event.target.value); resetPlayback(); }} className={selectClass} aria-label="Source node">
              {nodeOptions.map((label) => <option key={label} value={label}>{label}</option>)}
            </select>
          </label>
        )}
        {meta.requiresDestination && (
          <label className="flex items-center gap-1.5 text-[10px] text-slate-400">
            Destination
            <select value={destination} onChange={(event) => { setDestination(event.target.value); resetPlayback(); }} className={selectClass} aria-label="Destination node">
              {nodeOptions.map((label) => <option key={label} value={label}>{label}</option>)}
            </select>
          </label>
        )}
        <span className="ml-auto text-[10px] text-slate-500">{step.inputSummary || treeSummary(parsedTree)}</span>
      </div>

      {note && <p className="viz-note mt-1.5 text-[11px] leading-4 text-slate-500">{note}</p>}

      <div className="mt-3 rounded-2xl border border-white/8 bg-dark-900/50 p-3" aria-live="polite">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-neon-blue/25 bg-neon-blue/10 px-3 py-1 text-xs font-medium text-neon-blue">{step.operation}</span>
          {step.done && <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">Complete</span>}
          {step.found === true && <span className="rounded-full border border-neon-green/30 bg-neon-green/10 px-3 py-1 text-xs font-medium text-neon-green">Result found</span>}
          {step.found === false && <span className="rounded-full border border-red-400/30 bg-red-400/10 px-3 py-1 text-xs font-medium text-red-300">No result</span>}
          {step.result && <span className="rounded-full border border-neon-green/25 bg-neon-green/10 px-3 py-1 text-xs font-medium text-neon-green">Result: {step.result}</span>}
        </div>
        <motion.p key={playback.index} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.15 }} className="mt-2 text-xs leading-5 text-slate-200">
          {step.message}
        </motion.p>
        {step.stats.length > 0 && (
          <div className="mt-1.5 flex flex-wrap gap-2">
            {step.stats.map((item) => (
              <span key={item.label} className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-slate-300">
                {item.label}: <span className="font-mono text-neon-green">{String(item.value)}</span>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(220px,0.34fr)]">
        <div className="min-w-0 overflow-hidden rounded-2xl border border-white/8 bg-dark-900/50 p-2">
          <TreeCanvas
            tree={step.tree}
            positions={step.positions}
            nodeStates={step.nodeStates}
            edgeStates={step.edgeStates}
            nodeLabels={step.nodeLabels}
            nodeGroups={step.nodeGroups}
            current={step.current}
            currentEdge={step.currentEdge}
            selectedNode={selectedNode}
            onNodeClick={(id) => setSelectedNode(id)}
            ariaLabel={`${title ?? meta.title} tree visualization`}
          />
        </div>
        <div className="min-w-0 space-y-2">
          <TreeContextPanel step={step} />
        </div>
      </div>

      <div className="viz-legend mt-3 flex flex-wrap gap-3 border-t border-white/8 pt-3">
        {legendItems.map((item) => (
          <span key={item.label} className="flex items-center gap-2 text-[10px] text-slate-400">
            <span className={`h-3 w-3 rounded-sm border ${item.className}`} />
            {item.label}
          </span>
        ))}
      </div>

      <div className="mt-3">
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

      {detailOpen && (
        <DetailedTreeOverlay
          title={title ?? meta.title}
          description={description ?? meta.summary}
          steps={steps}
          startIndex={playback.index}
          speed={speed}
          accent={accent}
          note={note}
          onSpeedChange={setSpeed}
          onClose={() => setDetailOpen(false)}
          inputSummary={step.inputSummary}
          meta={meta}
        />
      )}
    </section>
  );
};

export default TreeVizPlayer;
