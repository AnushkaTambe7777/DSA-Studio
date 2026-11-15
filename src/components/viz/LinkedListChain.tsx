import React from 'react';
import type { CellState, LLNode } from '../../lib/viz/types';

const cellStyles: Record<CellState, string> = {
  default: 'border-white/10 bg-dark-800/60 text-slate-100',
  active: 'border-neon-blue bg-neon-blue/15 text-white shadow-[0_0_18px_rgba(56,189,248,0.22)]',
  compare: 'border-neon-blue/70 bg-neon-blue/10 text-neon-blue',
  swap: 'border-neon-orange bg-neon-orange/15 text-neon-orange',
  sorted: 'border-neon-green/50 bg-neon-green/10 text-neon-green',
  pivot: 'border-neon-orange bg-neon-orange/20 text-neon-orange ring-1 ring-neon-orange/40',
  found: 'border-neon-green bg-neon-green/20 text-neon-green shadow-[0_0_20px_rgba(74,222,128,0.24)]',
  eliminated: 'border-white/5 bg-dark-900/40 text-slate-600 opacity-40',
  window: 'border-neon-blue/30 bg-neon-blue/5 text-slate-100',
  min: 'border-neon-green bg-neon-green/12 text-neon-green',
  key: 'border-neon-orange bg-neon-orange/12 text-neon-orange',
  visited: 'border-white/10 bg-white/5 text-slate-400',
};

const pointerChip: Record<string, string> = {
  HEAD: 'border-neon-blue/40 bg-neon-blue/10 text-neon-blue',
  TAIL: 'border-neon-green/40 bg-neon-green/10 text-neon-green',
  CURRENT: 'border-neon-blue/40 bg-neon-blue/10 text-neon-blue',
  CURR: 'border-neon-blue/40 bg-neon-blue/10 text-neon-blue',
  PREV: 'border-neon-orange/40 bg-neon-orange/10 text-neon-orange',
  NEXT: 'border-neon-green/40 bg-neon-green/10 text-neon-green',
  SLOW: 'border-neon-blue/40 bg-neon-blue/10 text-neon-blue',
  FAST: 'border-neon-orange/40 bg-neon-orange/10 text-neon-orange',
  TARGET: 'border-neon-orange/40 bg-neon-orange/10 text-neon-orange',
  NEW: 'border-neon-green/40 bg-neon-green/10 text-neon-green',
  TEMP: 'border-neon-orange/40 bg-neon-orange/10 text-neon-orange',
  LEAD: 'border-neon-blue/40 bg-neon-blue/10 text-neon-blue',
  TRAIL: 'border-neon-orange/40 bg-neon-orange/10 text-neon-orange',
  LEFT: 'border-neon-blue/40 bg-neon-blue/10 text-neon-blue',
  RIGHT: 'border-neon-green/40 bg-neon-green/10 text-neon-green',
  MERGED: 'border-neon-green/40 bg-neon-green/10 text-neon-green',
  MID: 'border-neon-orange/40 bg-neon-orange/10 text-neon-orange',
  REV: 'border-neon-blue/40 bg-neon-blue/10 text-neon-blue',
  CYCLE: 'border-red-400/40 bg-red-400/10 text-red-300',
};

const chipFor = (label: string): string => pointerChip[label] ?? pointerChip.CURRENT;

export type LinkedListKind = 'singly' | 'doubly' | 'circular';

interface LinkedListChainProps {
  nodes: LLNode[];
  listType?: LinkedListKind;
  showAddresses?: boolean;
  dense?: boolean;
}

const LinkedListChain: React.FC<LinkedListChainProps> = ({
  nodes,
  listType = 'singly',
  showAddresses = false,
  dense = false,
}) => {
  if (nodes.length === 0) {
    return <span className="text-xs text-slate-500">Empty list</span>;
  }

  const isCircular = listType === 'circular';
  const dataWidth = dense ? 'w-10' : 'w-12';
  const linkWidth = dense ? 'w-6' : 'w-7';

  const renderNode = (node: LLNode, index: number) => {
    const isLast = index === nodes.length - 1;
    const state = node.state ?? 'default';
    const terminalLabel = isCircular ? 'HEAD' : 'NULL';
    const labels = node.pointers ?? [];

    return (
      <div key={node.id} className="flex flex-col items-center gap-1">
        <div className="flex min-h-[18px] flex-wrap items-end justify-center gap-0.5">
          {labels.map((label) => (
            <span
              key={label}
              className={`rounded border px-1 py-0.5 text-[8px] font-semibold uppercase leading-none tracking-wider ${chipFor(label)}`}
              title={`${label} points at node ${index}`}
            >
              {label}
            </span>
          ))}
        </div>

        <div
          className={`flex items-stretch overflow-hidden rounded-lg border transition-colors duration-200 ${cellStyles[state]}`}
          title={`node ${index}, value ${node.value}`}
        >
          {listType === 'doubly' && (
            <>
              <span
                className={`flex items-center justify-center font-mono text-[10px] text-slate-400 ${linkWidth} ${
                  index === 0 && !isCircular ? 'opacity-40' : ''
                }`}
                title={index === 0 && !isCircular ? 'prev = NULL' : 'prev pointer'}
              >
                ←
              </span>
              <span className="w-px bg-white/10" />
            </>
          )}

          <span
            className={`flex items-center justify-center font-mono font-semibold ${
              dense ? `h-9 text-[11px] ${dataWidth}` : `h-10 text-sm ${dataWidth}`
            }`}
          >
            {node.value}
          </span>

          <span className="w-px bg-white/10" />

          <span
            className={`flex items-center justify-center font-mono text-[9px] ${linkWidth} ${
              dense ? 'h-9' : 'h-10'
            } ${isLast ? (isCircular ? 'text-neon-blue' : 'text-slate-500') : 'text-slate-400'}`}
            title={isLast ? (isCircular ? 'next points back to HEAD' : 'next = NULL') : 'next pointer'}
          >
            {isLast ? terminalLabel : '•'}
          </span>
        </div>

        {showAddresses && node.address && (
          <span className="font-mono text-[9px] text-slate-500">{node.address}</span>
        )}
      </div>
    );
  };

  return (
    <div className="overflow-x-auto pb-1">
      <div className="inline-flex min-w-max flex-col gap-1.5">
        <div className="flex items-center">
          {nodes.map((node, index) => (
            <React.Fragment key={node.id}>
              {index > 0 && (
                <span
                  className="flex items-center justify-center px-0.5 text-xs text-neon-blue"
                  title="next pointer"
                  aria-hidden="true"
                >
                  →
                </span>
              )}
              {renderNode(node, index)}
            </React.Fragment>
          ))}
        </div>

        {isCircular && (
          <div className="flex items-center gap-2 pt-0.5 text-[9px] uppercase tracking-[0.16em] text-neon-blue">
            <span className="h-px flex-1 bg-neon-blue/30" />
            <span>↺ next wraps back to HEAD</span>
            <span className="h-px flex-1 bg-neon-blue/30" />
          </div>
        )}
      </div>
    </div>
  );
};

export default LinkedListChain;
