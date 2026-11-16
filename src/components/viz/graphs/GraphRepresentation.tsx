import React, { useMemo, useState } from 'react';
import type { GraphData } from '../../../lib/viz/graphs/types';
import { buildMatrix, edgeListRows, matrixHeaders, sortedNeighbors } from '../../../lib/viz/graphs';

type Tab = 'list' | 'matrix' | 'edges';

interface GraphRepresentationProps {
  graph: GraphData;
  matrix?: (number | string)[][];
  matrixHeaders?: string[];
  selectedNode?: string;
  selectedEdge?: string;
  compact?: boolean;
}

const GraphRepresentation: React.FC<GraphRepresentationProps> = ({
  graph,
  matrix,
  matrixHeaders: headers,
  selectedNode,
  selectedEdge,
  compact = false,
}) => {
  const [tab, setTab] = useState<Tab>('list');
  const selectedEdgeData = graph.edges.find((edge) => edge.id === selectedEdge);
  const activeNodes = useMemo(() => {
    const ids = new Set<string>();
    if (selectedNode) ids.add(selectedNode);
    if (selectedEdgeData) {
      ids.add(selectedEdgeData.from);
      ids.add(selectedEdgeData.to);
    }
    return ids;
  }, [selectedEdgeData, selectedNode]);
  const resolvedMatrix = useMemo(() => matrix ?? buildMatrix(graph), [graph, matrix]);
  const resolvedHeaders = useMemo(() => headers ?? matrixHeaders(graph), [graph, headers]);
  const rows = useMemo(() => edgeListRows(graph), [graph]);

  return (
    <div className="rounded-2xl border border-white/8 bg-dark-950/55">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 px-3 py-2">
        <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-slate-500">Representation</p>
        <div className="flex flex-wrap gap-1">
          {([
            ['list', 'Adjacency list'],
            ['matrix', 'Matrix'],
            ['edges', 'Edge list'],
          ] as const).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setTab(value)}
              className={`rounded-md px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.1em] transition-colors ${
                tab === value ? 'bg-neon-blue/15 text-neon-blue' : 'text-slate-500 hover:bg-white/5 hover:text-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className={`overflow-auto ${compact ? 'max-h-40 p-2' : 'max-h-56 p-3'}`}>
        {tab === 'list' && (
          <div className="space-y-1">
            {graph.nodes.map((node) => {
              const neighbors = sortedNeighbors(graph, node.id);
              const active = activeNodes.has(node.id);
              return (
                <div
                  key={node.id}
                  className={`flex items-start gap-2 rounded-md px-2 py-1 font-mono text-[10px] leading-4 ${
                    active ? 'bg-neon-blue/10 text-neon-blue' : 'text-slate-400'
                  }`}
                >
                  <span className={`w-4 shrink-0 font-semibold ${active ? 'text-white' : 'text-slate-200'}`}>{node.id}</span>
                  <span className="text-slate-600">→</span>
                  <span className="min-w-0 flex-1 truncate">
                    {neighbors.length === 0
                      ? '∅'
                      : neighbors.map((neighbor) => `${neighbor.to}${graph.weighted ? `(${neighbor.weight})` : ''}`).join(' → ')}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {tab === 'matrix' && (
          <table className="min-w-full border-separate border-spacing-0 text-center font-mono text-[9px]">
            <thead>
              <tr>
                <th className="sticky left-0 z-10 bg-dark-950 px-1.5 py-1 text-slate-600">·</th>
                {resolvedHeaders.map((header) => (
                  <th key={header} className={`px-1.5 py-1 ${activeNodes.has(header) ? 'text-neon-blue' : 'text-slate-500'}`}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {resolvedMatrix.map((row, rowIndex) => {
                const rowId = resolvedHeaders[rowIndex];
                return (
                  <tr key={rowId}>
                    <th className={`sticky left-0 z-10 bg-dark-950 px-1.5 py-1 ${activeNodes.has(rowId) ? 'text-neon-blue' : 'text-slate-500'}`}>{rowId}</th>
                    {row.map((value, colIndex) => {
                      const colId = resolvedHeaders[colIndex];
                      const isSelectedPair = selectedEdgeData && selectedEdgeData.from === rowId && selectedEdgeData.to === colId;
                      const isActiveRow = activeNodes.has(rowId) || activeNodes.has(colId);
                      return (
                        <td
                          key={`${rowId}-${colId}`}
                          className={`border border-white/5 px-1.5 py-1 ${
                            isSelectedPair ? 'bg-neon-orange/15 text-neon-orange' : isActiveRow ? 'bg-neon-blue/5 text-slate-200' : 'text-slate-400'
                          }`}
                        >
                          {String(value)}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}

        {tab === 'edges' && (
          <div className="space-y-1">
            <div className="grid grid-cols-[1fr_1fr_auto] gap-2 px-2 text-[9px] uppercase tracking-[0.12em] text-slate-600">
              <span>From</span>
              <span>To</span>
              <span>Weight</span>
            </div>
            {rows.length === 0 && <p className="px-2 py-2 text-[10px] text-slate-500">No edges.</p>}
            {rows.map((row, index) => {
              const edge = graph.edges[index];
              const active = edge.id === selectedEdge || (activeNodes.has(row.from) && activeNodes.has(row.to));
              return (
                <div
                  key={edge.id}
                  className={`grid grid-cols-[1fr_1fr_auto] gap-2 rounded-md px-2 py-1 font-mono text-[10px] ${
                    active ? 'bg-neon-orange/10 text-neon-orange' : 'text-slate-400'
                  }`}
                >
                  <span>{row.from}</span>
                  <span>{row.to}</span>
                  <span>{row.weight}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default GraphRepresentation;
