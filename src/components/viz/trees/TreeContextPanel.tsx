import React from 'react';
import type { TreeVizStep } from '../../../lib/viz/trees/types';

const TreeContextPanel: React.FC<{ step: TreeVizStep }> = ({ step }) => {
  const hasQueue = step.queue.length > 0;
  const hasStack = step.stack.length > 0;
  const hasOrder = step.order.length > 0;
  const hasPanels = step.panels.length > 0;
  if (!hasQueue && !hasStack && !hasOrder && !hasPanels) return null;

  return (
    <div className="space-y-2 rounded-2xl border border-white/8 bg-dark-950/55 p-3">
      {hasQueue && (
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500">Queue</p>
          <div className="mt-1 flex flex-wrap gap-1">
            {step.queue.map((id, index) => <span key={`${id}-${index}`} className="rounded border border-neon-blue/25 bg-neon-blue/10 px-1.5 py-0.5 font-mono text-[10px] text-neon-blue">{id}</span>)}
          </div>
        </div>
      )}
      {hasStack && (
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500">Call stack</p>
          <div className="mt-1 flex flex-wrap gap-1">
            {step.stack.map((id, index) => <span key={`${id}-${index}`} className="rounded border border-neon-orange/25 bg-neon-orange/10 px-1.5 py-0.5 font-mono text-[10px] text-neon-orange">{id}</span>)}
          </div>
        </div>
      )}
      {hasOrder && (
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500">Traversal order</p>
          <p className="mt-1 truncate font-mono text-[10px] text-neon-green">{step.order.join(' → ')}</p>
        </div>
      )}
      {step.panels.map((panel, index) => (
        <div key={`${panel.title}-${index}`}>
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500">{panel.title}</p>
          <div className="mt-1 flex flex-wrap gap-1">
            {panel.values.length > 0 ? panel.values.map((value, valueIndex) => (
              <span key={`${value}-${valueIndex}`} className="rounded border border-white/8 bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] text-slate-300">{value}</span>
            )) : <span className="text-[10px] text-slate-600">empty</span>}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TreeContextPanel;
