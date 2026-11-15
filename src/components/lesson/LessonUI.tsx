import React from 'react';

export const SectionHeading: React.FC<{
  kicker?: string;
  title?: string;
  children?: React.ReactNode;
}> = ({ kicker, title, children }) => (
  <div>
    {kicker && <p className="text-xs font-semibold uppercase tracking-[0.28em] text-neon-blue">{kicker}</p>}
    {title && <h3 className="mt-2 text-xl font-semibold text-white">{title}</h3>}
    {children && <div className="subtle-text mt-2 text-sm leading-7">{children}</div>}
  </div>
);

export const Objectives: React.FC<{ items: string[] }> = ({ items }) => (
  <section className="panel-muted rounded-2xl p-5">
    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neon-green">Learning Objectives</p>
    <ul className="mt-3 space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2 text-sm leading-6 text-slate-300">
          <span className="mt-0.5 text-neon-green">✓</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </section>
);

const calloutTones = {
  blue: 'border-neon-blue/30 bg-neon-blue/8 text-neon-blue',
  green: 'border-neon-green/30 bg-neon-green/8 text-neon-green',
  orange: 'border-neon-orange/30 bg-neon-orange/8 text-neon-orange',
  red: 'border-red-400/30 bg-red-400/8 text-red-300',
} as const;

export const Callout: React.FC<{
  tone?: keyof typeof calloutTones;
  title?: string;
  children: React.ReactNode;
}> = ({ tone = 'blue', title, children }) => (
  <aside className={`rounded-2xl border p-4 ${calloutTones[tone]}`}>
    {title && <p className="text-xs font-semibold uppercase tracking-[0.22em]">{title}</p>}
    <div className={`text-sm leading-6 text-slate-200 ${title ? 'mt-2' : ''}`}>{children}</div>
  </aside>
);

export const Formula: React.FC<{ children: React.ReactNode; caption?: string }> = ({ children, caption }) => (
  <div className="code-shell rounded-2xl p-4">
    <p className="font-mono text-sm leading-7 text-neon-green">{children}</p>
    {caption && <p className="mt-2 text-xs text-slate-500">{caption}</p>}
  </div>
);

export interface ComplexityRow {
  operation: string;
  best: string;
  average: string;
  worst: string;
  space?: string;
}

export const ComplexityTable: React.FC<{ rows: ComplexityRow[]; caption?: string }> = ({ rows, caption }) => (
  <div className="overflow-hidden rounded-2xl border border-white/10">
    <div className="overflow-x-auto">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead className="bg-white/5 text-[10px] uppercase tracking-[0.18em] text-slate-400">
          <tr>
            <th className="px-4 py-3 font-medium">Operation</th>
            <th className="px-4 py-3 font-medium">Best</th>
            <th className="px-4 py-3 font-medium">Average</th>
            <th className="px-4 py-3 font-medium">Worst</th>
            <th className="px-4 py-3 font-medium">Space</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {rows.map((row) => (
            <tr key={row.operation} className="text-slate-300">
              <td className="px-4 py-3 font-medium text-white">{row.operation}</td>
              <td className="px-4 py-3 font-mono text-neon-green">{row.best}</td>
              <td className="px-4 py-3 font-mono text-neon-blue">{row.average}</td>
              <td className="px-4 py-3 font-mono text-neon-orange">{row.worst}</td>
              <td className="px-4 py-3 font-mono text-slate-400">{row.space ?? 'O(1)'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {caption && <p className="border-t border-white/8 px-4 py-2 text-xs text-slate-500">{caption}</p>}
  </div>
);

export const StepList: React.FC<{ steps: { title: string; detail: string }[] }> = ({ steps }) => (
  <ol className="space-y-3">
    {steps.map((step, index) => (
      <li key={step.title} className="flex gap-3">
        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-neon-blue/30 bg-neon-blue/10 text-xs font-semibold text-neon-blue">
          {index + 1}
        </span>
        <div className="text-sm leading-6">
          <span className="font-medium text-white">{step.title}</span>
          <span className="text-slate-400"> — {step.detail}</span>
        </div>
      </li>
    ))}
  </ol>
);

export const Pseudocode: React.FC<{ code: string; caption?: string }> = ({ code, caption }) => (
  <div className="code-shell overflow-hidden rounded-2xl">
    <div className="flex items-center gap-2 border-b border-white/8 px-4 py-2.5">
      <span className="h-2.5 w-2.5 rounded-full bg-neon-orange" />
      <span className="h-2.5 w-2.5 rounded-full bg-neon-green" />
      <span className="h-2.5 w-2.5 rounded-full bg-neon-blue" />
      <span className="ml-2 text-[10px] uppercase tracking-[0.22em] text-slate-400">Pseudocode</span>
    </div>
    <pre className="overflow-x-auto p-4 text-[13px] leading-6 text-slate-200">
      <code>{code}</code>
    </pre>
    {caption && <p className="border-t border-white/8 px-4 py-2 text-xs text-slate-500">{caption}</p>}
  </div>
);

export const KeyTakeaways: React.FC<{ items: string[] }> = ({ items }) => (
  <section className="panel-muted rounded-2xl p-5">
    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neon-green">Key Takeaways</p>
    <ul className="mt-3 space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2 text-sm leading-6 text-slate-300">
          <span className="mt-0.5 text-neon-green">→</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </section>
);

export const CommonMistakes: React.FC<{ items: string[] }> = ({ items }) => (
  <section className="rounded-2xl border border-neon-orange/25 bg-neon-orange/5 p-5">
    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neon-orange">Common Mistakes</p>
    <ul className="mt-3 space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2 text-sm leading-6 text-slate-300">
          <span className="mt-0.5 text-neon-orange">!</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </section>
);

export const AdvantagesLimitations: React.FC<{ advantages: string[]; limitations: string[] }> = ({
  advantages,
  limitations,
}) => (
  <div className="grid gap-4 md:grid-cols-2">
    <div className="panel-muted rounded-2xl p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neon-green">Advantages</p>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
        {advantages.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="text-neon-green">+</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
    <div className="panel-muted rounded-2xl p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neon-orange">Limitations</p>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
        {limitations.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="text-neon-orange">−</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export const MiniTable: React.FC<{ headers: string[]; rows: string[][] }> = ({ headers, rows }) => (
  <div className="overflow-x-auto rounded-2xl border border-white/10">
    <table className="w-full min-w-[520px] text-left text-sm">
      <thead className="bg-white/5 text-[10px] uppercase tracking-[0.18em] text-slate-400">
        <tr>
          {headers.map((header) => (
            <th key={header} className="px-4 py-3 font-medium">
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-white/5">
        {rows.map((row) => (
          <tr key={row.join('|')} className="text-slate-300">
            {row.map((cell, index) => (
              <td key={`${cell}-${index}`} className={index === 0 ? 'px-4 py-3 font-medium text-white' : 'px-4 py-3'}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const chipTones = {
  blue: 'border-neon-blue/30 bg-neon-blue/10 text-neon-blue',
  green: 'border-neon-green/30 bg-neon-green/10 text-neon-green',
  orange: 'border-neon-orange/30 bg-neon-orange/10 text-neon-orange',
  slate: 'border-white/10 bg-white/5 text-slate-300',
} as const;

export const PropertyChips: React.FC<{ items: { label: string; value: string; tone?: keyof typeof chipTones }[] }> = ({
  items,
}) => (
  <div className="flex flex-wrap gap-2">
    {items.map((item) => (
      <span
        key={item.label}
        className={`rounded-xl border px-3 py-2 text-xs ${chipTones[item.tone ?? 'slate']}`}
      >
        <span className="uppercase tracking-[0.15em] opacity-70">{item.label}:</span>{' '}
        <span className="font-medium">{item.value}</span>
      </span>
    ))}
  </div>
);

export const Definition: React.FC<{ term: string; children: React.ReactNode }> = ({ term, children }) => (
  <div className="rounded-2xl border-l-2 border-neon-blue bg-neon-blue/5 p-4">
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neon-blue">{term}</p>
    <div className="mt-2 text-sm leading-7 text-slate-200">{children}</div>
  </div>
);
