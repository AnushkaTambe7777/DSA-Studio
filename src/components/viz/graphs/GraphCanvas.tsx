import React, { useId } from 'react';
import type { GraphData, GraphEdgeState, GraphNodeState, GraphPoint } from '../../../lib/viz/graphs/types';

const nodeStyles: Record<GraphNodeState, { fill: string; stroke: string; text: string; glow?: string }> = {
  neutral: { fill: '#0b1120', stroke: '#334155', text: '#cbd5e1' },
  active: { fill: 'rgba(56,189,248,0.18)', stroke: '#38bdf8', text: '#f8fafc', glow: 'rgba(56,189,248,0.45)' },
  visited: { fill: 'rgba(74,222,128,0.15)', stroke: '#4ade80', text: '#dcfce7' },
  candidate: { fill: 'rgba(251,146,60,0.15)', stroke: '#fb923c', text: '#ffedd5' },
  rejected: { fill: 'rgba(248,113,113,0.15)', stroke: '#f87171', text: '#fee2e2' },
  muted: { fill: 'rgba(15,23,42,0.6)', stroke: '#1e293b', text: '#64748b' },
  source: { fill: 'rgba(56,189,248,0.2)', stroke: '#38bdf8', text: '#f8fafc', glow: 'rgba(56,189,248,0.5)' },
  destination: { fill: 'rgba(251,146,60,0.18)', stroke: '#fb923c', text: '#ffedd5', glow: 'rgba(251,146,60,0.45)' },
};

const edgeStyles: Record<GraphEdgeState, { stroke: string; width: number; opacity: number; dash?: string }> = {
  normal: { stroke: '#475569', width: 1.6, opacity: 0.9 },
  active: { stroke: '#38bdf8', width: 3, opacity: 1 },
  tree: { stroke: '#4ade80', width: 2.6, opacity: 1 },
  candidate: { stroke: '#fb923c', width: 2.6, opacity: 1 },
  rejected: { stroke: '#f87171', width: 2.6, opacity: 1, dash: '5 4' },
  path: { stroke: '#4ade80', width: 4, opacity: 1 },
  muted: { stroke: '#1e293b', width: 1.4, opacity: 0.5 },
};

const groupColors = ['#38bdf8', '#4ade80', '#fb923c', '#f87171', '#94a3b8'];

interface GraphCanvasProps {
  graph: GraphData;
  positions: Record<string, GraphPoint>;
  nodeStates?: Record<string, GraphNodeState>;
  edgeStates?: Record<string, GraphEdgeState>;
  nodeGroups?: Record<string, number>;
  nodeLabels?: Record<string, string>;
  current?: string;
  currentEdge?: string;
  selectedNode?: string;
  selectedEdge?: string;
  compact?: boolean;
  height?: number;
  transitionMs?: number;
  onNodeClick?: (id: string) => void;
  onEdgeClick?: (id: string) => void;
  ariaLabel?: string;
}

const GraphCanvas: React.FC<GraphCanvasProps> = ({
  graph,
  positions,
  nodeStates = {},
  edgeStates = {},
  nodeGroups = {},
  nodeLabels = {},
  current,
  currentEdge,
  selectedNode,
  selectedEdge,
  compact = false,
  height,
  transitionMs = 260,
  onNodeClick,
  onEdgeClick,
  ariaLabel = 'Graph visualization',
}) => {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const width = compact ? 620 : 860;
  const canvasHeight = height ?? (compact ? 300 : 540);
  const padX = compact ? 34 : 52;
  const padY = compact ? 28 : 42;
  const radius = compact ? 15 : 21;
  const fontSize = compact ? 10 : 12;
  const badgeSize = compact ? 8 : 9;
  const transitionStyle = { transitionDuration: `${transitionMs}ms` };

  const pointFor = (id: string): GraphPoint | undefined => {
    const normalized = positions[id];
    if (!normalized) return undefined;
    return {
      x: padX + normalized.x * (width - padX * 2),
      y: padY + normalized.y * (canvasHeight - padY * 2),
    };
  };

  const markerId = (state: GraphEdgeState) => `graph-arrow-${uid}-${state}`;
  const markerColor = (state: GraphEdgeState) => edgeStyles[state].stroke;

  return (
    <svg
      viewBox={`0 0 ${width} ${canvasHeight}`}
      className="block h-auto w-full select-none"
      role="img"
      aria-label={ariaLabel}
    >
      <defs>
        {(['normal', 'active', 'tree', 'candidate', 'rejected', 'path', 'muted'] as GraphEdgeState[]).map((state) => (
          <marker
            key={state}
            id={markerId(state)}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth={compact ? 5 : 6}
            markerHeight={compact ? 5 : 6}
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill={markerColor(state)} />
          </marker>
        ))}
        <filter id={`graph-glow-${uid}`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g>
        {graph.edges.map((edge) => {
          const from = pointFor(edge.from);
          const to = pointFor(edge.to);
          if (!from || !to) return null;
          const state = edgeStates[edge.id] ?? 'normal';
          const style = edgeStyles[state];
          const directed = graph.directed || edge.directed;
          const isSelfLoop = edge.from === edge.to;
          const midX = (from.x + to.x) / 2;
          const midY = (from.y + to.y) / 2;
          let d = '';
          let labelX = midX;
          let labelY = midY;
          if (isSelfLoop) {
            const loopRadius = radius * 1.5;
            d = `M ${from.x - radius * 0.7} ${from.y - radius * 0.7} C ${from.x - loopRadius * 2} ${from.y - loopRadius * 2.4}, ${from.x + loopRadius * 2} ${from.y - loopRadius * 2.4}, ${from.x + radius * 0.7} ${from.y - radius * 0.7}`;
            labelX = from.x;
            labelY = from.y - loopRadius * 2;
          } else {
            const dx = to.x - from.x;
            const dy = to.y - from.y;
            const distance = Math.max(1, Math.sqrt(dx * dx + dy * dy));
            const ux = dx / distance;
            const uy = dy / distance;
            const startX = from.x + ux * (radius + 1);
            const startY = from.y + uy * (radius + 1);
            const endX = to.x - ux * (radius + (directed ? 8 : 1));
            const endY = to.y - uy * (radius + (directed ? 8 : 1));
            d = `M ${startX} ${startY} L ${endX} ${endY}`;
            labelX = (startX + endX) / 2 + -uy * 10;
            labelY = (startY + endY) / 2 + ux * 10;
          }
          const weightText = graph.weighted && edge.weight !== undefined ? String(edge.weight) : '';
          return (
            <g key={edge.id} onClick={() => onEdgeClick?.(edge.id)} className={onEdgeClick ? 'cursor-pointer' : undefined}>
              <path
                d={d}
                className="graph-edge"
                style={transitionStyle}
                fill="none"
                stroke={style.stroke}
                strokeWidth={selectedEdge === edge.id ? style.width + 1.6 : style.width}
                strokeOpacity={style.opacity}
                strokeDasharray={style.dash}
                strokeLinecap="round"
                markerEnd={directed ? `url(#${markerId(state)})` : undefined}
              />
              {selectedEdge === edge.id && (
                <path d={d} className="graph-edge-selected" style={transitionStyle} fill="none" stroke="rgba(56,189,248,0.35)" strokeWidth={style.width + 6} strokeLinecap="round" />
              )}
              {currentEdge === edge.id && (
                <path
                  d={d}
                  className="graph-edge-flow"
                  fill="none"
                  stroke={style.stroke}
                  strokeWidth={Math.max(2.2, style.width - 0.4)}
                  strokeOpacity={0.95}
                  strokeLinecap="round"
                  pointerEvents="none"
                />
              )}
              {currentEdge === edge.id && (
                <circle cx={labelX} cy={labelY} r={compact ? 3 : 4} fill={style.stroke}>
                  <animate attributeName="opacity" values="0.35;1;0.35" dur="1.2s" repeatCount="indefinite" />
                </circle>
              )}
              {weightText && (
                <g>
                  <rect
                    className="graph-label-badge"
                    style={transitionStyle}
                    x={labelX - (compact ? 8 : 10)}
                    y={labelY - (compact ? 7 : 8)}
                    width={compact ? 16 : 20}
                    height={compact ? 14 : 16}
                    rx={4}
                    fill="#050816"
                    stroke={style.stroke}
                    strokeOpacity={0.55}
                  />
                  <text className="graph-label" style={transitionStyle} x={labelX} y={labelY + (compact ? 3 : 3.5)} textAnchor="middle" fontSize={badgeSize} fill={style.stroke} fontFamily="ui-monospace, monospace">
                    {weightText}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </g>

      <g>
        {graph.nodes.map((node) => {
          const point = pointFor(node.id);
          if (!point) return null;
          const state = nodeStates[node.id] ?? 'neutral';
          const style = nodeStyles[state];
          const group = nodeGroups[node.id];
          const groupColor = group && group > 0 ? groupColors[(group - 1) % groupColors.length] : undefined;
          const isCurrent = current === node.id;
          const isSelected = selectedNode === node.id;
          const label = node.label ?? node.id;
          const extra = nodeLabels[node.id];
          return (
            <g
              key={node.id}
              onClick={() => onNodeClick?.(node.id)}
              className={onNodeClick ? 'cursor-pointer' : undefined}
              role={onNodeClick ? 'button' : undefined}
              aria-label={`Vertex ${node.id}`}
            >
              {(isCurrent || style.glow) && (
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={radius + 7}
                  className={isCurrent ? 'graph-node-glow' : undefined}
                  fill={style.glow ?? (state === 'visited' ? 'rgba(74,222,128,0.28)' : 'rgba(56,189,248,0.22)')}
                  opacity={isCurrent ? 0.55 : 0.3}
                  filter={`url(#graph-glow-${uid})`}
                />
              )}
              {groupColor && <circle className="graph-node-group" style={transitionStyle} cx={point.x} cy={point.y} r={radius + 3.5} fill="none" stroke={groupColor} strokeOpacity={0.65} strokeWidth={1.4} />}
              {isSelected && <circle className="graph-node-selected" cx={point.x} cy={point.y} r={radius + 6} fill="none" stroke="#38bdf8" strokeWidth={1.5} strokeDasharray="4 3" />}
              <circle className="graph-node" style={transitionStyle} cx={point.x} cy={point.y} r={radius} fill={style.fill} stroke={style.stroke} strokeWidth={isCurrent ? 2.4 : 1.5} />
              <text className="graph-label" style={transitionStyle} x={point.x} y={point.y + (compact ? 3 : 4)} textAnchor="middle" fontSize={fontSize} fontWeight={600} fill={style.text} fontFamily="ui-monospace, monospace">
                {label}
              </text>
              {extra && (
                <g>
                  <rect
                    className="graph-label-badge"
                    style={transitionStyle}
                    x={point.x - Math.max(12, extra.length * (compact ? 2.5 : 3))}
                    y={point.y + radius + (compact ? 4 : 6)}
                    width={Math.max(24, extra.length * (compact ? 5 : 6))}
                    height={compact ? 12 : 15}
                    rx={4}
                    fill="#050816"
                    stroke={style.stroke}
                    strokeOpacity={0.45}
                  />
                  <text className="graph-label" style={transitionStyle} x={point.x} y={point.y + radius + (compact ? 13 : 17)} textAnchor="middle" fontSize={badgeSize} fill={style.stroke} fontFamily="ui-monospace, monospace">
                    {extra}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </g>

      {graph.nodes.length === 0 && (
        <text x={width / 2} y={canvasHeight / 2} textAnchor="middle" fill="#64748b" fontSize={13}>
          Add vertices and edges to begin.
        </text>
      )}
    </svg>
  );
};

export default GraphCanvas;
