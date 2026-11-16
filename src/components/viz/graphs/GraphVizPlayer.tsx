import React, { useEffect, useMemo, useState } from 'react';
import { Maximize2, MousePointer2, RotateCcw, Shuffle } from 'lucide-react';
import { motion } from 'framer-motion';
import type { GraphAlgorithmId, GraphData, GraphVizStep } from '../../../lib/viz/graphs/types';
import {
  buildGraphSteps,
  cloneGraph,
  getGraphMeta,
  graphSummary,
  layoutGraph,
  parseGraphInput,
  randomGraph,
  serializeGraph,
  validateGraph,
} from '../../../lib/viz/graphs';
import { usePlayback } from '../../../hooks/usePlayback';
import GraphCanvas from './GraphCanvas';
import GraphRepresentation from './GraphRepresentation';
import DetailedGraphOverlay from './DetailedGraphOverlay';
import Transport from '../Transport';

const accentText = { blue: 'text-neon-blue', green: 'text-neon-green', orange: 'text-neon-orange' } as const;

const legendItems = [
  { label: 'Unvisited', className: 'border-slate-600 bg-dark-950' },
  { label: 'Active', className: 'border-neon-blue bg-neon-blue/20' },
  { label: 'Visited / accepted', className: 'border-neon-green bg-neon-green/15' },
  { label: 'Candidate / relaxation', className: 'border-neon-orange bg-neon-orange/15' },
  { label: 'Rejected / cycle', className: 'border-red-400 bg-red-400/15' },
];

const selectClass =
  'rounded-xl border border-white/10 bg-dark-950/70 px-2.5 py-2 text-xs text-slate-100 outline-none transition-colors focus:border-neon-blue/50';
const inputClass =
  'min-w-0 rounded-xl border border-white/10 bg-dark-950/70 px-3 py-2 font-mono text-xs text-slate-100 outline-none transition-colors focus:border-neon-blue/50';

const emptyStep = (graph: GraphData, positions: Record<string, { x: number; y: number }>, message: string): GraphVizStep => ({
  graph,
  positions,
  nodeStates: Object.fromEntries(graph.nodes.map((node) => [node.id, 'neutral' as const])),
  edgeStates: Object.fromEntries(graph.edges.map((edge) => [edge.id, 'normal' as const])),
  nodeGroups: {},
  nodeLabels: {},
  visited: [],
  stack: [],
  queue: [],
  order: [],
  distances: {},
  parents: {},
  indegree: {},
  low: {},
  discovery: {},
  finish: {},
  components: [],
  operation: 'Cannot run',
  message,
  stats: [],
  inputSummary: graphSummary(graph),
  done: true,
  found: false,
});

interface GraphVizPlayerProps {
  algorithmId: GraphAlgorithmId;
  title?: string;
  description?: string;
  note?: string;
  accent?: keyof typeof accentText;
  initialInput?: string;
  initialSource?: string;
  initialDestination?: string;
}

const GraphVizPlayer: React.FC<GraphVizPlayerProps> = ({
  algorithmId,
  title,
  description,
  note,
  accent = 'blue',
  initialInput,
  initialSource,
  initialDestination,
}) => {
  const meta = getGraphMeta(algorithmId);
  const defaultInput = initialInput ?? meta.defaultInput;
  const [input, setInput] = useState(defaultInput);
  const [draft, setDraft] = useState(defaultInput);
  const [inputError, setInputError] = useState('');
  const [source, setSource] = useState(initialSource ?? meta.defaultSource ?? '');
  const [destination, setDestination] = useState(initialDestination ?? meta.defaultDestination ?? '');
  const [pickMode, setPickMode] = useState<'source' | 'destination' | null>(null);
  const [selectedNode, setSelectedNode] = useState<string | undefined>();
  const [selectedEdge, setSelectedEdge] = useState<string | undefined>();
  const [newVertex, setNewVertex] = useState('');
  const [edgeFrom, setEdgeFrom] = useState('');
  const [edgeTo, setEdgeTo] = useState('');
  const [edgeWeight, setEdgeWeight] = useState('1');
  const [removeVertex, setRemoveVertex] = useState('');
  const [removeEdge, setRemoveEdge] = useState('');
  const [speed, setSpeed] = useState(3);
  const [detailOpen, setDetailOpen] = useState(false);

  const graph = useMemo(() => parseGraphInput(input), [input]);
  const positions = useMemo(() => layoutGraph(graph, meta.layout), [graph, meta.layout]);
  const validationErrors = useMemo(
    () => validateGraph(graph, meta, { source, destination }),
    [graph, meta, source, destination],
  );

  useEffect(() => {
    const ids = graph.nodes.map((node) => node.id);
    if (ids.length === 0) return;
    if (!ids.includes(source)) setSource(ids[0]);
    if (meta.requiresDestination && !ids.includes(destination)) setDestination(ids[ids.length - 1]);
    if (selectedNode && !ids.includes(selectedNode)) setSelectedNode(undefined);
    if (selectedEdge && !graph.edges.some((edge) => edge.id === selectedEdge)) setSelectedEdge(undefined);
    if (removeVertex && !ids.includes(removeVertex)) setRemoveVertex(ids[0]);
    if (!removeEdge || !graph.edges.some((edge) => edge.id === removeEdge)) setRemoveEdge(graph.edges[0]?.id ?? '');
    if (!edgeFrom || !ids.includes(edgeFrom)) setEdgeFrom(ids[0]);
    if (!edgeTo || !ids.includes(edgeTo)) setEdgeTo(ids[ids.length - 1]);
  }, [destination, edgeFrom, edgeTo, graph, meta.requiresDestination, removeEdge, removeVertex, selectedEdge, selectedNode, source]);

  const steps = useMemo(() => {
    if (validationErrors.length > 0) {
      return [emptyStep(graph, positions, validationErrors[0])];
    }
    try {
      const built = buildGraphSteps(algorithmId, input, { source, destination });
      return built.length > 0 ? built : [emptyStep(graph, positions, 'No execution steps were generated for this graph.')];
    } catch {
      return [emptyStep(graph, positions, 'Could not build execution steps for this graph. Check the graph input.')];
    }
  }, [algorithmId, graph, input, positions, source, destination, validationErrors]);

  const playback = usePlayback(steps.length, speed);
  const step = steps[playback.index] ?? steps[steps.length - 1];

  const resetPlayback = () => playback.reset();

  const applyInput = () => {
    const parsed = parseGraphInput(draft);
    if (parsed.nodes.length === 0) {
      setInputError('Add at least one vertex, for example: A-B; B-C');
      return;
    }
    setInputError('');
    setInput(draft);
    setSelectedNode(undefined);
    setSelectedEdge(undefined);
    setPickMode(null);
    resetPlayback();
  };

  const commitGraph = (next: GraphData) => {
    const serialized = serializeGraph(next);
    setInput(serialized);
    setDraft(serialized);
    setInputError('');
    setSelectedNode(undefined);
    setSelectedEdge(undefined);
    setPickMode(null);
    resetPlayback();
  };

  const randomize = () => {
    const next = randomGraph(graph.directed, graph.weighted);
    const serialized = serializeGraph(next);
    setInput(serialized);
    setDraft(serialized);
    setSource(next.nodes[0]?.id ?? '');
    setDestination(next.nodes[next.nodes.length - 1]?.id ?? '');
    setInputError('');
    setSelectedNode(undefined);
    setSelectedEdge(undefined);
    setPickMode(null);
    resetPlayback();
  };

  const resetGraph = () => {
    setInput(defaultInput);
    setDraft(defaultInput);
    setSource(initialSource ?? meta.defaultSource ?? '');
    setDestination(initialDestination ?? meta.defaultDestination ?? '');
    setInputError('');
    setSelectedNode(undefined);
    setSelectedEdge(undefined);
    setPickMode(null);
    resetPlayback();
  };

  const addVertex = () => {
    const id = newVertex.trim();
    if (!id) return;
    if (!/^[A-Za-z0-9_]+$/.test(id)) {
      setInputError('Vertex names may only use letters, numbers, and underscores.');
      return;
    }
    if (graph.nodes.some((node) => node.id === id)) {
      setInputError(`Vertex ${id} already exists.`);
      return;
    }
    const next = cloneGraph(graph);
    next.nodes.push({ id });
    setNewVertex('');
    commitGraph(next);
  };

  const addEdge = () => {
    if (!edgeFrom || !edgeTo) return;
    if (!graph.nodes.some((node) => node.id === edgeFrom) || !graph.nodes.some((node) => node.id === edgeTo)) {
      setInputError('Both edge endpoints must be existing vertices.');
      return;
    }
    const duplicate = graph.edges.some((edge) =>
      graph.directed ? edge.from === edgeFrom && edge.to === edgeTo : (edge.from === edgeFrom && edge.to === edgeTo) || (edge.from === edgeTo && edge.to === edgeFrom),
    );
    if (duplicate) {
      setInputError('That edge already exists.');
      return;
    }
    const weight = Number(edgeWeight);
    if (graph.weighted && (edgeWeight.trim() === '' || !Number.isFinite(weight))) {
      setInputError('Enter a numeric edge weight.');
      return;
    }
    const next = cloneGraph(graph);
    next.edges.push({
      id: `e${Date.now()}`,
      from: edgeFrom,
      to: edgeTo,
      weight: graph.weighted ? weight : undefined,
      directed: graph.directed,
    });
    commitGraph(next);
  };

  const removeSelectedVertex = () => {
    if (!removeVertex) return;
    const next = cloneGraph(graph);
    next.nodes = next.nodes.filter((node) => node.id !== removeVertex);
    next.edges = next.edges.filter((edge) => edge.from !== removeVertex && edge.to !== removeVertex);
    setRemoveVertex(next.nodes[0]?.id ?? '');
    commitGraph(next);
  };

  const removeSelectedEdge = () => {
    if (!removeEdge) return;
    const next = cloneGraph(graph);
    next.edges = next.edges.filter((edge) => edge.id !== removeEdge);
    setRemoveEdge(next.edges[0]?.id ?? '');
    commitGraph(next);
  };

  const toggleDirected = () => {
    const next = cloneGraph(graph);
    next.directed = !next.directed;
    next.edges = next.edges.map((edge) => ({ ...edge, directed: next.directed }));
    commitGraph(next);
  };

  const toggleWeighted = () => {
    const next = cloneGraph(graph);
    next.weighted = !next.weighted;
    next.edges = next.edges.map((edge, index) => ({
      ...edge,
      weight: next.weighted ? (edge.weight ?? (index % 5) + 1) : undefined,
    }));
    commitGraph(next);
  };

  const handleNodeClick = (id: string) => {
    setSelectedNode(id);
    setSelectedEdge(undefined);
    if (pickMode === 'source') {
      setSource(id);
      setPickMode(null);
      resetPlayback();
    } else if (pickMode === 'destination') {
      setDestination(id);
      setPickMode(null);
      resetPlayback();
    }
  };

  const openDetailed = () => {
    playback.pause();
    setDetailOpen(true);
  };

  const outputStr = step.result ?? null;
  const currentStats = step.stats;

  return (
    <section className="panel rounded-3xl p-4 lg:p-5">
      <div className="flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className={`text-xs font-semibold uppercase tracking-[0.3em] ${accentText[accent]}`}>Live graph</p>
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
          <label className="text-[10px] uppercase tracking-[0.18em] text-slate-500" htmlFor={`${algorithmId}-graph-input`}>
            Graph input
          </label>
          <input
            id={`${algorithmId}-graph-input`}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') applyInput();
            }}
            spellCheck={false}
            className={`${inputClass} flex-1`}
            aria-label="Graph input. Use A-B for undirected edges, A->B for directed edges, and :weight for weights."
          />
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={applyInput} className="control-button rounded-xl px-3 py-2 text-xs font-semibold text-white">Apply</button>
            <button type="button" onClick={randomize} className="control-button flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs text-white"><Shuffle size={13} /> Random</button>
            <button type="button" onClick={resetGraph} className="control-button flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs text-white"><RotateCcw size={13} /> Reset</button>
          </div>
        </div>
        <p className="mt-1.5 text-[10px] leading-4 text-slate-500">
          Syntax: <span className="font-mono text-slate-400">A-B</span> undirected · <span className="font-mono text-slate-400">A-&gt;B</span> directed · <span className="font-mono text-slate-400">A-B:4</span> weighted. Click a vertex to inspect it.
        </p>
        {inputError && <p className="mt-1.5 text-[11px] text-red-300">{inputError}</p>}
        {validationErrors.length > 0 && <p className="mt-1.5 text-[11px] text-neon-orange">{validationErrors.join(' ')}</p>}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 rounded-2xl border border-white/8 bg-dark-950/30 p-2.5">
        <span className="text-[10px] uppercase tracking-[0.16em] text-slate-500">Parameters</span>
        {meta.requiresSource && (
          <label className="flex items-center gap-1.5 text-[10px] text-slate-400">
            {meta.sourceLabel ?? 'Source'}
            <select value={source} onChange={(event) => { setSource(event.target.value); resetPlayback(); }} className={selectClass} aria-label={meta.sourceLabel ?? 'Source'}>
              {graph.nodes.map((node) => <option key={node.id} value={node.id}>{node.id}</option>)}
            </select>
          </label>
        )}
        {meta.requiresDestination && (
          <label className="flex items-center gap-1.5 text-[10px] text-slate-400">
            {meta.destinationLabel ?? 'Destination'}
            <select value={destination} onChange={(event) => { setDestination(event.target.value); resetPlayback(); }} className={selectClass} aria-label={meta.destinationLabel ?? 'Destination'}>
              {graph.nodes.map((node) => <option key={node.id} value={node.id}>{node.id}</option>)}
            </select>
          </label>
        )}
        {meta.requiresSource && (
          <button
            type="button"
            onClick={() => setPickMode(pickMode === 'source' ? null : 'source')}
            className={`control-button flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-[10px] ${pickMode === 'source' ? 'border-neon-blue/50 text-neon-blue' : 'text-slate-300'}`}
          >
            <MousePointer2 size={12} /> Pick source
          </button>
        )}
        {meta.requiresDestination && (
          <button
            type="button"
            onClick={() => setPickMode(pickMode === 'destination' ? null : 'destination')}
            className={`control-button flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-[10px] ${pickMode === 'destination' ? 'border-neon-orange/50 text-neon-orange' : 'text-slate-300'}`}
          >
            <MousePointer2 size={12} /> Pick destination
          </button>
        )}
        <button type="button" onClick={toggleDirected} className={`control-button rounded-xl px-2.5 py-2 text-[10px] ${graph.directed ? 'text-neon-blue' : 'text-slate-400'}`}>
          {graph.directed ? 'Directed' : 'Undirected'}
        </button>
        <button type="button" onClick={toggleWeighted} className={`control-button rounded-xl px-2.5 py-2 text-[10px] ${graph.weighted ? 'text-neon-orange' : 'text-slate-400'}`}>
          {graph.weighted ? 'Weighted' : 'Unweighted'}
        </button>
        <span className="ml-auto text-[10px] text-slate-500">{graphSummary(graph)}</span>
      </div>

      <details className="mt-2 rounded-2xl border border-white/8 bg-dark-950/30 p-2.5">
        <summary className="cursor-pointer text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">Graph editor</summary>
        <div className="mt-2 flex flex-wrap items-end gap-2">
          <label className="flex items-center gap-1.5 text-[10px] text-slate-500">
            Vertex
            <input value={newVertex} onChange={(event) => setNewVertex(event.target.value)} placeholder="H" className={`${inputClass} w-16`} aria-label="New vertex id" />
          </label>
          <button type="button" onClick={addVertex} className="control-button rounded-xl px-2.5 py-2 text-[10px] text-white">Add vertex</button>

          <span className="mx-1 h-5 w-px bg-white/10" />

          <label className="flex items-center gap-1.5 text-[10px] text-slate-500">
            Edge
            <select value={edgeFrom} onChange={(event) => setEdgeFrom(event.target.value)} className={selectClass} aria-label="Edge from">
              {graph.nodes.map((node) => <option key={node.id} value={node.id}>{node.id}</option>)}
            </select>
            <span className="text-slate-600">→</span>
            <select value={edgeTo} onChange={(event) => setEdgeTo(event.target.value)} className={selectClass} aria-label="Edge to">
              {graph.nodes.map((node) => <option key={node.id} value={node.id}>{node.id}</option>)}
            </select>
            {graph.weighted && <input value={edgeWeight} onChange={(event) => setEdgeWeight(event.target.value)} className={`${inputClass} w-14`} aria-label="Edge weight" />}
          </label>
          <button type="button" onClick={addEdge} className="control-button rounded-xl px-2.5 py-2 text-[10px] text-white">Add edge</button>

          <span className="mx-1 h-5 w-px bg-white/10" />

          <label className="flex items-center gap-1.5 text-[10px] text-slate-500">
            Remove
            <select value={removeVertex} onChange={(event) => setRemoveVertex(event.target.value)} className={selectClass} aria-label="Vertex to remove">
              {graph.nodes.map((node) => <option key={node.id} value={node.id}>{node.id}</option>)}
            </select>
          </label>
          <button type="button" onClick={removeSelectedVertex} className="control-button rounded-xl px-2.5 py-2 text-[10px] text-white">Vertex</button>
          <select value={removeEdge} onChange={(event) => setRemoveEdge(event.target.value)} className={selectClass} aria-label="Edge to remove">
            <option value="">Edge…</option>
            {graph.edges.map((edge) => <option key={edge.id} value={edge.id}>{edge.from}—{edge.to}</option>)}
          </select>
          <button type="button" onClick={removeSelectedEdge} className="control-button rounded-xl px-2.5 py-2 text-[10px] text-white">Edge</button>
        </div>
      </details>

      {note && <p className="viz-note mt-1.5 text-[11px] leading-4 text-slate-500">{note}</p>}

      <div className="mt-3 rounded-2xl border border-white/8 bg-dark-900/50 p-3" aria-live="polite">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-neon-blue/25 bg-neon-blue/10 px-3 py-1 text-xs font-medium text-neon-blue">{step.operation}</span>
          {step.done && <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">Complete</span>}
          {step.found === true && <span className="rounded-full border border-neon-green/30 bg-neon-green/10 px-3 py-1 text-xs font-medium text-neon-green">Result found</span>}
          {step.found === false && <span className="rounded-full border border-red-400/30 bg-red-400/10 px-3 py-1 text-xs font-medium text-red-300">No result</span>}
          {outputStr && <span className="rounded-full border border-neon-green/25 bg-neon-green/10 px-3 py-1 text-xs font-medium text-neon-green">Result: {outputStr}</span>}
        </div>
        <motion.p key={playback.index} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.15 }} className="mt-2 text-xs leading-5 text-slate-200">
          {step.message}
        </motion.p>
        {currentStats.length > 0 && (
          <div className="mt-1.5 flex flex-wrap gap-2">
            {currentStats.map((item) => (
              <span key={item.label} className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-slate-300">
                {item.label}: <span className="font-mono text-neon-green">{String(item.value)}</span>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(220px,0.36fr)]">
        <div className="min-w-0 overflow-hidden rounded-2xl border border-white/8 bg-dark-900/50 p-2">
          <GraphCanvas
            graph={step.graph}
            positions={step.positions}
            nodeStates={step.nodeStates}
            edgeStates={step.edgeStates}
            nodeGroups={step.nodeGroups}
            nodeLabels={step.nodeLabels}
            current={step.current}
            currentEdge={step.currentEdge}
            selectedNode={selectedNode}
            selectedEdge={selectedEdge}
            onNodeClick={handleNodeClick}
            onEdgeClick={(id) => { setSelectedEdge(id); setSelectedNode(undefined); }}
            ariaLabel={`${title ?? meta.title} graph visualization`}
          />
        </div>
        <div className="min-w-0 space-y-2">
          <GraphRepresentation
            graph={step.graph}
            matrix={step.matrix}
            matrixHeaders={step.matrixHeaders}
            selectedNode={selectedNode}
            selectedEdge={selectedEdge}
          />
          <StructuresPanel step={step} />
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
        <DetailedGraphOverlay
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

const StructuresPanel: React.FC<{ step: GraphVizStep }> = ({ step }) => {
  const hasQueue = step.queue.length > 0;
  const hasStack = step.stack.length > 0;
  const hasDistances = Object.keys(step.distances).length > 0 && Object.values(step.distances).some((value) => value !== '∞');
  const hasDsu = Boolean(step.dsu);
  if (!hasQueue && !hasStack && !hasDistances && !hasDsu && step.components.length === 0) return null;

  return (
    <div className="space-y-2 rounded-2xl border border-white/8 bg-dark-950/55 p-3">
      {hasQueue && (
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500">Queue</p>
          <div className="mt-1 flex flex-wrap gap-1">
            {step.queue.map((id) => <span key={id} className="rounded border border-neon-blue/25 bg-neon-blue/10 px-1.5 py-0.5 font-mono text-[10px] text-neon-blue">{id}</span>)}
          </div>
        </div>
      )}
      {hasStack && (
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500">Stack</p>
          <div className="mt-1 flex flex-wrap gap-1">
            {step.stack.map((id, index) => <span key={`${id}-${index}`} className="rounded border border-neon-orange/25 bg-neon-orange/10 px-1.5 py-0.5 font-mono text-[10px] text-neon-orange">{id}</span>)}
          </div>
        </div>
      )}
      {hasDistances && (
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500">Distances</p>
          <div className="mt-1 flex flex-wrap gap-1">
            {Object.entries(step.distances).map(([id, value]) => (
              <span key={id} className="rounded border border-white/8 bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
                {id}:<span className="text-neon-green">{String(value)}</span>
              </span>
            ))}
          </div>
        </div>
      )}
      {hasDsu && step.dsu && (
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500">DSU parent</p>
          <div className="mt-1 flex flex-wrap gap-1">
            {Object.entries(step.dsu.parent).map(([id, parent]) => (
              <span key={id} className="rounded border border-white/8 bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] text-slate-300">{id}→{parent}</span>
            ))}
          </div>
        </div>
      )}
      {step.components.length > 0 && (
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500">Components</p>
          <div className="mt-1 space-y-1">
            {step.components.map((component, index) => (
              <p key={index} className="truncate font-mono text-[10px] text-slate-400">{index + 1}: {component.join(', ')}</p>
            ))}
          </div>
        </div>
      )}
      {step.matrix && (
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500">Distance matrix</p>
          <div className="mt-1 overflow-auto">
            <table className="min-w-full border-separate border-spacing-0 text-center font-mono text-[9px]">
              <thead>
                <tr><th className="px-1 text-slate-600">·</th>{step.matrixHeaders?.map((header) => <th key={header} className="px-1 text-slate-500">{header}</th>)}</tr>
              </thead>
              <tbody>
                {step.matrix.map((row, rowIndex) => (
                  <tr key={step.matrixHeaders?.[rowIndex] ?? rowIndex}>
                    <th className="px-1 text-slate-500">{step.matrixHeaders?.[rowIndex] ?? rowIndex}</th>
                    {row.map((value, colIndex) => <td key={colIndex} className="border border-white/5 px-1 text-slate-400">{String(value)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default GraphVizPlayer;
