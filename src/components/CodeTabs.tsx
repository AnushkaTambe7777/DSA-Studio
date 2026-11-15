import React, { useState } from 'react';

export interface CodeSnippets {
  cpp: string;
  python: string;
  java: string;
}

type Language = keyof CodeSnippets;

const meta: Record<Language, { label: string; extension: string; tone: string }> = {
  python: { label: 'Python', extension: 'py', tone: 'text-neon-green' },
  cpp: { label: 'C++', extension: 'cpp', tone: 'text-neon-blue' },
  java: { label: 'Java', extension: 'java', tone: 'text-neon-orange' },
};

const order: Language[] = ['python', 'cpp', 'java'];

interface CodeTabsProps {
  snippets: CodeSnippets;
  title?: string;
  note?: string;
}

const CodeTabs: React.FC<CodeTabsProps> = ({ snippets, title = 'Implementation', note }) => {
  const [language, setLanguage] = useState<Language>('python');
  const [copied, setCopied] = useState(false);
  const activeMeta = meta[language];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippets[language]);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="code-shell overflow-hidden rounded-3xl">
      <div className="flex flex-col gap-3 border-b border-white/8 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-neon-orange" />
          <span className="h-3 w-3 rounded-full bg-neon-green" />
          <span className="h-3 w-3 rounded-full bg-neon-blue" />
          <span className="ml-2 text-xs uppercase tracking-[0.24em] text-slate-400">{title}</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {order.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                setLanguage(option);
                setCopied(false);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                language === option
                  ? `bg-white/8 ${meta[option].tone}`
                  : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
              }`}
            >
              {meta[option].label}
            </button>
          ))}
          <button
            type="button"
            onClick={copy}
            className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-400 transition-colors hover:border-white/20 hover:text-white"
          >
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between px-5 pt-3 text-[10px] uppercase tracking-[0.22em] text-slate-500">
        <span>{title.toLowerCase().replace(/\s+/g, '-')}.{activeMeta.extension}</span>
        <span className={activeMeta.tone}>{activeMeta.label}</span>
      </div>

      <pre className="max-h-[520px] overflow-auto p-5 text-[13px] leading-6 text-slate-100">
        <code>{snippets[language]}</code>
      </pre>

      {note && <p className="border-t border-white/8 px-5 py-3 text-xs leading-5 text-slate-500">{note}</p>}
    </div>
  );
};

export default CodeTabs;
