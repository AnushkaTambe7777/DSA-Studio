import React, { useId } from 'react';
import type { TreeData, TreeEdgeState, TreeNodeState, TreePoint } from '../../../lib/viz/trees/types';

const nodeStyles: Record<TreeNodeState, { fill: string; stroke: string; text: string; glow?: string }> = {
  neutral: { fill: '#0b1120', stroke: '#334155', text: '#cbd5e1' },
  active: { fill: 'rgba(56,189,248,0.2)', stroke: '#38bdf8', text: '#f8fafc', glow: 'rgba(56,189,248,0.42)' },
  visited: { fill: 'rgba(74,222,128,0.16)', stroke: '#4ade80', text: '#dcfce7' },
  candidate: { fill: 'rgba(251,146,60,0.16)', stroke: '#fb923c', text: '#ffedd5' },
  rejected: { fill: 'rgba(248,113,113,0.16)', stroke: '#f87171', text: '#fee2e2' },
  muted: { fill: 'rgba(15,23,42,0.55)', stroke: '#1e293b', text: '#64748b' },
  found: { fill: 'rgba(74,222,128,0.22)', stroke: '#4ade80', text: '#dcfce7', glow: 'rgba(74,222,128,0.45)' },
  inserted: { fill: 'rgba(56,189,248,0.14)', stroke: '#67e8f9', text: '#ecfeff', glow: 'rgba(103,232,249,0.3)' },
  deleted: { fill: 'rgba(248,113,113,0.12)', stroke: '#f87171', text: '#fecaca' },
  rotated: { fill: 'rgba(251,146,60,0.2)', stroke: '#fb923c', text: '#ffedd5', glow: 'rgba(251,146,60,0.38)' },
  target: { fill: 'rgba(251,146,60,0.2)', stroke: '#fb923c', text: '#ffedd5', glow: 'rgba(251,146,60,0.45)' },
};

const edgeStyles: Record<TreeEdgeState, { stroke: string; width: number; opacity: number; dash?: string }> = {
  normal: { stroke: '#475569', width: 1.8, opacity: 0.9 },
  active: { stroke: '#38bdf8', width: 3, opacity: 1 },
  tree: { stroke: '#4ade80', width: 2.6, opacity: 1 },
  candidate: { stroke: '#fb923c', width: 2.6, opacity: 1, dash: '5 4' },
  rejected: { stroke: '#f87171', width: 2.6, opacity: 0.9, dash: '5 4' },
  path: { stroke: '#4ade80', width: 4, opacity: 1 },
  muted: { stroke: '#1e293b', width: 1.4, opacity: 0.5 },
};

const groupColors = ['#38bdf8', '#4ade80', '#fb923c', '#f87171', '#94a3b8'];

interface TreeCanvasProps {
  tree: TreeData;
  positions: Record<string, TreePoint>;
  nodeStates?: Record<string, TreeNodeState>;
  edgeStates?: Record<string, TreeEdgeState>;
  nodeLabels?: Record<string, string>;
  nodeGroups?: Record<string, number>;
  current?: string;
  currentEdge?: string;
  selectedNode?: string;
  compact?: boolean;
  height?: number;
  transitionMs?: number;
  onNodeClick?: (id: string) => void;
  ariaLabel?: string;
}

const TreeCanvas: React.FC<TreeCanvasProps> = ({
  tree,
  positions,
  nodeStates = {},
  edgeStates = {},
  nodeLabels = {},
  nodeGroups = {},
  current,
  currentEdge,
  selectedNode,
  compact = false,
  height,
  transitionMs = 280,
  onNodeClick,
  ariaLabel = 'Tree visualization',
}) => {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const width = compact ? 680 : 920;
  const canvasHeight = height ?? (compact ? 330 : 560);
  const padX = compact ? 34 : 48;
  const padY = compact ? 30 : 40;
  const radius = compact ? 17 : 24;
  const fontSize = compact ? 10 : 13;
  const badgeSize = compact ? 8 : 9;
  const transitionStyle = { transitionDuration: `${transitionMs}ms` };
  const pointFor = (id: string): TreePoint | undefined => {
    const normalized = positions[id];
    if (!normalized) return undefined;
    return {
      x: padX + normalized.x * (width - padX * 2),
      y: padY + normalized.y * (canvasHeight - padY * 2),
    };
  };

  return (
    <svg viewBox={`0 0 ${width} ${canvasHeight}`} className="block h-auto w-full select-none" role="img" aria-label={ariaLabel}>
      <defs>
        <filter id={`tree-glow-${uid}`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g>
        {tree.edges.map((edge) => {
          const from = pointFor(edge.from);
          const to = pointFor(edge.to);
          if (!from || !to) return null;
          const state = edgeStates[edge.id] ?? 'normal';
          const style = edgeStyles[state];
          const dx = to.x - from.x;
          const dy = to.y - from.y;
          const distance = Math.max(1, Math.sqrt(dx * dx + dy * dy));
          const ux = dx / distance;
          const uy = dy / distance;
          const startX = from.x + ux * (radius + 1);
          const startY = from.y + uy * (radius + 1);
          const endX = to.x - ux * (radius + 1);
          const endY = to.y - uy * (radius + 1);
          const d = `M ${startX} ${startY} L ${endX} ${endY}`;
          return (
            <g key={edge.id}>
              <path
                d={d}
                className="tree-edge"
                style={transitionStyle}
                fill="none"
                stroke={style.stroke}
                strokeWidth={style.width}
                strokeOpacity={style.opacity}
                strokeDasharray={style.dash}
                strokeLinecap="round"
              />
              {currentEdge === edge.id && (
                <path
                  d={d}
                  className="tree-edge-flow"
                  fill="none"
                  stroke={style.stroke}
                  strokeWidth={Math.max(2.4, style.width - 0.4)}
                  strokeLinecap="round"
                  pointerEvents="none"
                />
              )}
            </g>
          );
        })}
      </g>

      <g>
        {tree.nodes.map((node) => {
          const point = pointFor(node.id);
          if (!point) return null;
          const state = nodeStates[node.id] ?? 'neutral';
          const style = nodeStyles[state];
          const isCurrent = current === node.id;
          const isSelected = selectedNode === node.id;
          const group = nodeGroups[node.id];
          const groupColor = group && group > 0 ? groupColors[(group - 1) % groupColors.length] : undefined;
          const extra = nodeLabels[node.id] ?? node.meta;
          const labelLength = node.label.length;
          const textSize = labelLength > 5 ? fontSize - 3 : labelLength > 3 ? fontSize - 1.5 : fontSize;
          return (
            <g
              key={node.id}
              onClick={() => onNodeClick?.(node.id)}
              className={onNodeClick ? 'cursor-pointer' : undefined}
              role={onNodeClick ? 'button' : undefined}
              aria-label={`Tree node ${node.label}`}
            >
              {(isCurrent || style.glow) && (
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={radius + (compact ? 6 : 9)}
                  className={isCurrent ? 'tree-node-glow' : undefined}
                  fill={style.glow ?? 'rgba(56,189,248,0.2)'}
                  opacity={isCurrent ? 0.55 : 0.32}
                  filter={`url(#tree-glow-${uid})`}
                />
              )}
              {groupColor && (
                <circle className="tree-node-group" style={transitionStyle} cx={point.x} cy={point.y} r={radius + 3.5} fill="none" stroke={groupColor} strokeOpacity={0.7} strokeWidth={1.4} />
              )}
              {isSelected && (
                <circle className="tree-node-selected" cx={point.x} cy={point.y} r={radius + 6} fill="none" stroke="#38bdf8" strokeWidth={1.5} strokeDasharray="4 3" />
              )}
              <circle
                className="tree-node"
                style={transitionStyle}
                cx={point.x}
                cy={point.y}
                r={radius}
                fill={style.fill}
                stroke={style.stroke}
                strokeWidth={isCurrent ? 2.6 : 1.5}
                strokeDasharray={state === 'deleted' ? '4 3' : undefined}
              />
              <text
                className="tree-label"
                style={transitionStyle}
                x={point.x}
                y={point.y + (compact ? 3 : 4)}
                textAnchor="middle"
                fontSize={textSize}
                fontWeight={600}
                fill={style.text}
                fontFamily="ui-monospace, monospace"
              >
                {node.label}
              </text>
              {extra && (
                <g>
                  <rect
                    className="tree-label-badge"
                    style={transitionStyle}
                    x={point.x - Math.max(compact ? 10 : 13, extra.length * (compact ? 2.5 : 3))}
                    y={point.y + radius + (compact ? 4 : 6)}
                    width={Math.max(compact ? 20 : 26, extra.length * (compact ? 5 : 6))}
                    height={compact ? 12 : 15}
                    rx={4}
                    fill="#050816"
                    stroke={style.stroke}
                    strokeOpacity={0.5}
                  />
                  <text
                    className="tree-label"
                    style={transitionStyle}
                    x={point.x}
                    y={point.y + radius + (compact ? 13 : 17)}
                    textAnchor="middle"
                    fontSize={badgeSize}
                    fill={style.stroke}
                    fontFamily="ui-monospace, monospace"
                  >
                    {extra}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </g>

      {tree.nodes.length === 0 && (
        <text x={width / 2} y={canvasHeight / 2} textAnchor="middle" fill="#64748b" fontSize={13}>
          Add values to build a tree.
        </text>
      )}
    </svg>
  );
};

export default TreeCanvas;
