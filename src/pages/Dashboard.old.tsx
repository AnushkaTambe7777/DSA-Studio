import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Code2, Eye, Gauge, Layers, Play, RotateCcw, Sparkles } from 'lucide-react';
import { arrayLessons } from '../content/arrays/course';
import { linkedListLessons } from '../content/linked-lists/course';
import { stackLessons } from '../content/stacks/course';
import { queueLessons } from '../content/queues/course';

type LessonLike = { id: string; number: number; title: string };

type ModuleDef = {
  key: 'arrays' | 'linked-lists' | 'stacks' | 'queues';
  name: string;
  path: string;
  storageKey: string;
  lessons: LessonLike[];
  desc: string;
  accent: 'blue' | 'green' | 'orange';
  icon: React.ReactNode;
  motif: React.ReactNode;
};

const loadCompleted = (key: string): Set<string> => {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return new Set();
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((v): v is string => typeof v === 'string'));
  } catch {
    return new Set();
  }
};

const accentMap = {
  blue: {
    text: 'text-neon-blue',
    border: 'border-neon-blue/25',
    bg: 'bg-neon-blue/10',
    glow: 'glow-blue',
    bar: 'from-neon-blue to-cyan-300',
    ring: 'hover:ring-neon-blue/30',
  },
  green: {
    text: 'text-neon-green',
    border: 'border-neon-green/25',
    bg: 'bg-neon-green/10',
    glow: 'glow-green',
    bar: 'from-neon-green to-emerald-300',
    ring: 'hover:ring-neon-green/30',
  },
  orange: {
    text: 'text-neon-orange',
    border: 'border-neon-orange/25',
    bg: 'bg-neon-orange/10',
    glow: 'glow-orange',
    bar: 'from-neon-orange to-amber-300',
    ring: 'hover:ring-neon-orange/30',
  },
} as const;

const ArrayMotif = () => (
  <svg viewBox="0 0 120 36" className="h-9 w-auto" aria-hidden="true">
    {[0, 1, 2, 3].map((i) => (
      <g key={i} transform={`translate(${i * 30},0)`}>
        <rect x="1" y="4" width="26" height="28" rx="6" className="fill-neon-blue/10 stroke-neon-blue/50" />
        <text x="14" y="23" textAnchor="middle" className="fill-neon-blue text-[11px] font-mono">{[7, 3, 9, 2][i]}</text>
      </g>
    ))}
  </svg>
);
const ListMotif = () => (
  <svg viewBox="0 0 140 36" className="h-9 w-auto" aria-hidden="true">
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect x={2 + i * 46} y="6" width="26" height="24" rx="7" className="fill-neon-green/10 stroke-neon-green/50" />
        <circle cx={18 + i * 46} cy="18" r="4" className="fill-neon-green/60" />
        {i < 2 && <path d={`M ${30 + i * 46} 18 L ${46 + i * 46} 18`} className="stroke-neon-green/50" strokeWidth="2" markerEnd="url(#garr)" />}
      </g>
    ))}
    <defs><marker id="garr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" className="fill-neon-green/60" /></marker></defs>
  </svg>
);
const StackMotif = () => (
  <svg viewBox="0 0 70 48" className="h-10 w-auto" aria-hidden="true">
    {[0, 1, 2].map((i) => (
      <rect key={i} x="10" y={30 - i * 11} width="50" height="10" rx="4" className={i === 2 ? 'fill-neon-orange/20 stroke-neon-orange/70' : 'fill-neon-orange/8 stroke-neon-orange/35'} />
    ))}
    <text x="35" y="10" textAnchor="middle" className="fill-neon-orange/80 text-[8px] font-semibold">TOP</text>
  </svg>
);
const QueueMotif = () => (
  <svg viewBox="0 0 140 36" className="h-9 w-auto" aria-hidden="true">
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={18 + i * 28} y="6" width="24" height="24" rx="6" className={i === 0 || i === 3 ? 'fill-neon-blue/18 stroke-neon-blue/60' : 'fill-neon-blue/8 stroke-neon-blue/35'} />
    ))}
    <text x="6" y="22" className="fill-neon-blue/80 text-[8px] font-semibold">F</text>
    <text x="131" y="22" className="fill-neon-orange/80 text-[8px] font-semibold">R</text>
  </svg>
);

const HeroVisual = () => (
  <div className="relative mx-auto w-full max-w-[520px]">
    <div className="absolute -inset-6 rounded-[32px] bg-neon-blue/10 blur-3xl" />
    <svg viewBox="0 0 520 360" className="relative h-auto w-full" role="img" aria-label="Algorithm visualization illustration">
      <defs>
        <linearGradient id="hg1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#4ade80" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      <rect x="10" y="10" width="500" height="340" rx="28" className="fill-dark-900/60 stroke-white/10" />
      {/* array row */}
      <g transform="translate(34,36)">
        <text x="0" y="0" className="fill-slate-400 text-[11px] font-semibold uppercase tracking-[0.2em]">Array</text>
        {[12, 5, 18, 9, 14].map((v, i) => (
          <g key={i} transform={`translate(${i * 48},14)`}>
            <rect width="40" height="34" rx="8" className={i === 1 ? 'fill-neon-blue/20 stroke-neon-blue/70' : i === 3 ? 'fill-neon-orange/15 stroke-neon-orange/60' : 'fill-white/5 stroke-white/15'} />
            <text x="20" y="22" textAnchor="middle" className="fill-slate-100 text-[13px] font-mono">{v}</text>
            <text x="20" y="46" textAnchor="middle" className="fill-slate-500 text-[9px] font-mono">{i}</text>
          </g>
        ))}
        <text x="58" y="70" className="fill-neon-blue text-[9px]">i</text>
        <text x="154" y="70" className="fill-neon-orange text-[9px]">j</text>
      </g>
      {/* linked list */}
      <g transform="translate(34,130)">
        <text x="0" y="0" className="fill-slate-400 text-[11px] font-semibold uppercase tracking-[0.2em]">Linked List</text>
        {[10, 20, 30].map((v, i) => (
          <g key={i}>
            <rect x={i * 86} y="14" width="54" height="30" rx="9" className={i === 0 ? 'fill-neon-green/15 stroke-neon-green/60' : 'fill-white/5 stroke-white/15'} />
            <text x={i * 86 + 27} y="34" textAnchor="middle" className="fill-slate-100 text-[12px] font-mono">{v}</text>
            {i < 2 && <path d={`M ${i * 86 + 56} 29 L ${i * 86 + 84} 29`} className="stroke-neon-green/60" strokeWidth="2" />}
            {i < 2 && <path d={`M ${i * 86 + 80} 25 L ${i * 86 + 86} 29 L ${i * 86 + 80} 33`} className="fill-none stroke-neon-green/60" strokeWidth="2" />}
          </g>
        ))}
        <text x="4" y="56" className="fill-neon-green text-[9px]">HEAD</text>
      </g>
      {/* stack & queue */}
      <g transform="translate(34,220)">
        <text x="0" y="0" className="fill-slate-400 text-[11px] font-semibold uppercase tracking-[0.2em]">Stack</text>
        {[40, 20, 10].map((_, i) => (
          <rect key={i} x="6" y={18 + i * 28} width="64" height="24" rx="7" className={i === 0 ? 'fill-neon-orange/18 stroke-neon-orange/60' : 'fill-white/5 stroke-white/12'} />
        ))}
        {[40, 20, 10].map((v, i) => (<text key={v} x="38" y={34 + i * 28} textAnchor="middle" className="fill-slate-100 text-[11px] font-mono">{v}</text>))}
        <text x="78" y="34" className="fill-neon-orange text-[9px]">TOP</text>
      </g>
      <g transform="translate(170,220)">
        <text x="0" y="0" className="fill-slate-400 text-[11px] font-semibold uppercase tracking-[0.2em]">Queue</text>
        {[5, 8, 13, 21].map((v, i) => (
          <g key={i} transform={`translate(${i * 42},18)`}>
            <rect width="36" height="30" rx="8" className={i === 0 ? 'fill-neon-blue/18 stroke-neon-blue/60' : i === 3 ? 'fill-neon-green/12 stroke-neon-green/50' : 'fill-white/5 stroke-white/12'} />
            <text x="18" y="20" textAnchor="middle" className="fill-slate-100 text-[11px] font-mono">{v}</text>
          </g>
        ))}
        <text x="2" y="62" className="fill-neon-blue text-[9px]">FRONT</text>
        <text x="132" y="62" className="fill-neon-green text-[9px]">REAR</text>
        <path d="M 10 74 C 60 92, 120 92, 170 74" className="fill-none stroke-[url(#hg1)]" strokeWidth="1.5" strokeDasharray="4 4" />
      </g>
      {/* floating dots */}
      <circle cx="470" cy="60" r="3" className="fill-neon-blue/70" />
      <circle cx="450" cy="110" r="2" className="fill-neon-green/60" />
      <circle cx="485" cy="150" r="2.5" className="fill-neon-orange/60" />
    </svg>
  </div>
);

const DryRunDemo: React.FC = () => {
  const [step, setStep] = useState(0);
  const frames = [
    { arr: [7, 3, 9, 2], hi: [0, 1], msg: 'Compare 7 and 3 â€” out of order, swap them.', op: 'Compare' },
    { arr: [3, 7, 9, 2], hi: [1, 2], msg: 'Compare 7 and 9 â€” already in order.', op: 'Compare' },
    { arr: [3, 7, 9, 2], hi: [2, 3], msg: 'Compare 9 and 2 â€” swap to move 2 left.', op: 'Swap' },
    { arr: [3, 7, 2, 9], hi: [3], msg: 'Pass 1 complete. Largest element settled at the end.', op: 'Pass done' },
  ];
  useEffect(() => {
    const t = window.setInterval(() => setStep((s) => (s + 1) % frames.length), 1800);
    return () => window.clearInterval(t);
  }, []);
  const f = frames[step];
  return (
    <div className="panel-muted rounded-2xl p-4">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-neon-blue">Detailed Dry Run Â· Bubble Sort</p>
        <span className="rounded-full border border-neon-green/25 bg-neon-green/10 px-2 py-0.5 text-[10px] text-neon-green">Step {step + 1}/{frames.length}</span>
      </div>
      <div className="mt-4 flex items-end justify-center gap-2">
        {f.arr.map((v, i) => {
          const active = f.hi.includes(i);
          return (
            <div key={i} className="flex flex-col items-center gap-1">
              <motion.div animate={{ y: active ? -4 : 0 }} transition={{ duration: 0.25 }} className={`flex h-12 w-12 items-center justify-center rounded-xl border font-mono text-sm font-semibold ${active ? 'border-neon-blue bg-neon-blue/15 text-white shadow-[0_0_18px_rgba(56,189,248,0.25)]' : i === 3 && step === 3 ? 'border-neon-green/50 bg-neon-green/10 text-neon-green' : 'border-white/10 bg-dark-800/60 text-slate-100'}`}>
                {v}
              </motion.div>
              <span className="text-[10px] text-slate-500">[{i}]</span>
            </div>
          );
        })}
      </div>
      <div className="mt-4 rounded-xl border border-white/8 bg-dark-950/40 p-3">
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-neon-orange/25 bg-neon-orange/10 px-2 py-0.5 text-[10px] text-neon-orange">{f.op}</span>
          <span className="text-[10px] text-slate-500">Live variables: i, j, swapped</span>
        </div>
        <p className="mt-2 text-xs leading-5 text-slate-200">{f.msg}</p>
      </div>
      <div className="mt-3 flex items-center gap-2 text-[10px] text-slate-500">
        <Play size={12} className="text-neon-green" /> Auto-playing iteration timeline
      </div>
    </div>
  );
};

const Dashboard: React.FC = () => {
  const modules = useMemo<ModuleDef[]>(
    () => [
      { key: 'arrays', name: 'Arrays', path: '/arrays', storageKey: 'dsa-studio:arrays:completed', lessons: arrayLessons, desc: 'Indexed storage, traversal, searching, sorting, and core problem-solving patterns.', accent: 'blue', icon: <Layers size={18} />, motif: <ArrayMotif /> },
      { key: 'linked-lists', name: 'Linked Lists', path: '/linked-lists', storageKey: 'dsa-studio:linked-lists:completed', lessons: linkedListLessons, desc: 'Pointer-based nodes, dynamic structure, traversal, and classic list algorithms.', accent: 'green', icon: <ArrowRight size={18} />, motif: <ListMotif /> },
      { key: 'stacks', name: 'Stacks', path: '/stacks', storageKey: 'dsa-studio:stacks:completed', lessons: stackLessons, desc: 'LIFO operations powering expression evaluation, recursion, and monotonic patterns.', accent: 'orange', icon: <Layers size={18} />, motif: <StackMotif /> },
      { key: 'queues', name: 'Queues', path: '/queues', storageKey: 'dsa-studio:queues:completed', lessons: queueLessons, desc: 'FIFO flow, circular/deque variants, BFS, windows, and scheduling patterns.', accent: 'blue', icon: <RotateCcw size={18} />, motif: <QueueMotif /> },
    ],
    [],
  );

  const moduleStats = useMemo(() => {
    return modules.map((m) => {
      const completedSet = loadCompleted(m.storageKey);
      const validCompleted = m.lessons.filter((l) => completedSet.has(l.id));
      const completedCount = validCompleted.length;
      const percent = m.lessons.length ? Math.round((completedCount / m.lessons.length) * 100) : 0;
      const next = m.lessons.find((l) => !completedSet.has(l.id)) ?? m.lessons[0];
      return { ...m, completedSet, completedCount, percent, next };
    });
  }, [modules]);

  const totals = useMemo(() => {
    const availableModules = moduleStats.length;
    const totalLessons = moduleStats.reduce((s, m) => s + m.lessons.length, 0);
    const lessonsCompleted = moduleStats.reduce((s, m) => s + m.completedCount, 0);
    const overallPercent = totalLessons ? Math.round((lessonsCompleted / totalLessons) * 100) : 0;
    return { availableModules, totalLessons, lessonsCompleted, overallPercent };
  }, [moduleStats]);

  const continueTarget = useMemo(() => {
    const withProgress = moduleStats.filter((m) => m.completedCount > 0 && m.completedCount < m.lessons.length);
    const inProgress = withProgress[0] ?? moduleStats.find((m) => m.completedCount > 0);
    if (!inProgress) return null;
    return inProgress;
  }, [moduleStats]);

  return (
    <div className="space-y-10 lg:space-y-12">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-dark-900/95 via-dark-950/95 to-dark-900/90 px-6 py-8 shadow-[0_30px_80px_rgba(5,8,22,0.55)] lg:px-10 lg:py-10">
        <div className="pointer-events-none absolute inset-0 opacity-60" style={{ backgroundImage: 'radial-gradient(circle at 20% 10%, rgba(56,189,248,0.18), transparent 30%), radial-gradient(circle at 85% 20%, rgba(74,222,128,0.14), transparent 28%), radial-gradient(circle at 60% 90%, rgba(251,146,60,0.12), transparent 30%)' }} />
        <div className="relative grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-neon-green/25 bg-neon-green/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-neon-green">
              <Sparkles size={13} /> Interactive Algorithm Laboratory
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
              Think in Algorithms. <span className="accent-text">See How They Work.</span>
            </h1>
            <p className="subtle-text mt-5 max-w-xl text-base leading-7 sm:text-lg">
              Explore data structures, experiment with algorithms, and understand every step of execution through interactive visual learning.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#modules" className="inline-flex items-center gap-2 rounded-2xl border border-neon-blue/40 bg-neon-blue/15 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(56,189,248,0.18)] transition-all hover:-translate-y-0.5 hover:border-neon-blue/60 hover:bg-neon-blue/20">
                Explore Courses <ArrowRight size={16} />
              </a>
              <Link to={continueTarget ? `${continueTarget.path}?lesson=${continueTarget.next.id}` : '/arrays'} className="control-button inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold text-slate-100">
                <Play size={15} className="text-neon-green" /> Continue Learning
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: 'Modules', value: totals.availableModules, tone: 'blue' as const },
                { label: 'Total lessons', value: totals.totalLessons, tone: 'blue' as const },
                { label: 'Completed', value: totals.lessonsCompleted, tone: 'green' as const },
                { label: 'Overall progress', value: `${totals.overallPercent}%`, tone: 'orange' as const },
              ].map((s) => (
                <div key={s.label} className={`panel-muted rounded-2xl border px-4 py-3 ${accentMap[s.tone].border}`}>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500">{s.label}</p>
                  <p className={`mt-1 text-xl font-semibold ${accentMap[s.tone].text}`}>{s.value}</p>
                </div>
              ))}
            </div>
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* Continue Learning */}
      <section className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="panel rounded-3xl p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-neon-blue">Continue Learning</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Pick up where you left off</h2>
            </div>
            <BookOpen size={20} className="mt-1 text-neon-blue/70" />
          </div>
          {continueTarget ? (
            <div className="mt-5 rounded-2xl border border-white/8 bg-dark-950/40 p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-full border px-3 py-1 text-xs font-medium ${accentMap[continueTarget.accent].border} ${accentMap[continueTarget.accent].bg} ${accentMap[continueTarget.accent].text}`}>{continueTarget.name}</span>
                <span className="text-xs text-slate-400">{continueTarget.completedCount} / {continueTarget.lessons.length} lessons completed</span>
              </div>
              <p className="mt-3 text-sm text-slate-400">Next up</p>
              <p className="mt-1 text-lg font-semibold text-white">{continueTarget.next.number}. {continueTarget.next.title}</p>
              <div className="mt-4">
                <div className="flex items-center justify-between text-[11px] text-slate-500"><span>Module progress</span><span className={accentMap[continueTarget.accent].text}>{continueTarget.percent}%</span></div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/8">
                  <div className={`h-full rounded-full bg-gradient-to-r ${accentMap[continueTarget.accent].bar}`} style={{ width: `${continueTarget.percent}%` }} />
                </div>
              </div>
              <Link to={`${continueTarget.path}?lesson=${continueTarget.next.id}`} className="mt-5 inline-flex items-center gap-2 rounded-xl border border-neon-blue/35 bg-neon-blue/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neon-blue/15">
                Continue Learning <ArrowRight size={15} />
              </Link>
            </div>
          ) : (
            <div className="mt-5 rounded-2xl border border-dashed border-white/12 bg-dark-950/30 p-6">
              <p className="text-lg font-semibold text-white">Start your first visualization</p>
              <p className="subtle-text mt-2 text-sm leading-6">No learning activity yet. Begin with Arrays to see how DSA Studio walks you through concepts, code, and step-by-step execution.</p>
              <Link to="/arrays" className="mt-4 inline-flex items-center gap-2 rounded-xl border border-neon-green/35 bg-neon-green/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neon-green/15">
                Start with Arrays <ArrowRight size={15} />
              </Link>
            </div>
          )}
        </div>

        <div className="panel rounded-3xl p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-neon-green">Inside the Algorithm Lab</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Detailed Dry Run</h2>
          <p className="subtle-text mt-2 text-sm leading-6">Inspect algorithms iteration by iteration â€” watch comparisons, swaps, pointer moves, and live variables evolve at every step.</p>
          <div className="mt-4">
            <DryRunDemo />
          </div>
          <Link to="/arrays" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-neon-blue hover:text-neon-blue/80">
            Open a live lesson to explore in detail <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* Explore Modules */}
      <section id="modules" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-neon-orange">Explore Learning Modules</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Choose a structure to visualize</h2>
            <p className="subtle-text mt-2 max-w-2xl text-sm leading-6">Each module combines concept slides, interactive visualizations, and Detailed Dry Run so you can see algorithms execute step by step.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {moduleStats.map((m) => {
            const a = accentMap[m.accent];
            return (
              <Link key={m.key} to={m.path} className={`topic-card panel group flex flex-col rounded-3xl p-5 ring-1 ring-transparent transition-all ${a.ring}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl border ${a.border} ${a.bg} ${a.text}`}>{m.icon}</div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-slate-300">{m.lessons.length} lessons</span>
                </div>
                <div className="mt-4">{m.motif}</div>
                <h3 className="mt-4 text-xl font-semibold text-white">{m.name}</h3>
                <p className="subtle-text mt-2 text-sm leading-6">{m.desc}</p>
                <div className="mt-4">
                  <div className="flex items-center justify-between text-[11px] text-slate-500"><span>{m.completedCount} completed</span><span className={a.text}>{m.percent}%</span></div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/8"><div className={`h-full rounded-full bg-gradient-to-r ${a.bar}`} style={{ width: `${m.percent}%` }} /></div>
                </div>
                <div className={`mt-5 inline-flex items-center gap-1.5 text-sm font-medium ${a.text}`}>Explore Module <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" /></div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Learning Experience */}
      <section className="panel rounded-[28px] p-6 lg:p-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-neon-green">Learning Experience</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">Learn by Watching. <span className="accent-text">Understand by Doing.</span></h2>
          <p className="subtle-text mt-3 text-sm leading-6">DSA Studio is built to turn abstract ideas into visible, traceable execution â€” so you build intuition, not just memorization.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {[
            { icon: <Eye size={18} />, title: 'Interactive visualizations', body: 'See arrays, pointers, stacks, and queues move in real time as algorithms run.', tone: 'blue' as const },
            { icon: <Play size={18} />, title: 'Step-by-step execution', body: 'Control playback, inspect each operation, and follow the logic one step at a time.', tone: 'green' as const },
            { icon: <Sparkles size={18} />, title: 'Detailed Dry Run', body: 'Trace iterations with live variables, state snapshots, and clear explanations.', tone: 'orange' as const },
            { icon: <Code2 size={18} />, title: 'Multiple languages', body: 'Study implementations in C++, Python, and Java alongside the same visual flow.', tone: 'blue' as const },
            { icon: <Gauge size={18} />, title: 'Complexity analysis', body: 'Connect what you see to time and space behavior for each operation and algorithm.', tone: 'green' as const },
          ].map((f) => {
            const a = accentMap[f.tone];
            return (
              <div key={f.title} className="panel-muted rounded-2xl p-4 transition-transform duration-200 hover:-translate-y-1">
                <div className={`flex h-9 w-9 items-center justify-center rounded-xl border ${a.border} ${a.bg} ${a.text}`}>{f.icon}</div>
                <h3 className="mt-3 text-sm font-semibold text-white">{f.title}</h3>
                <p className="subtle-text mt-1.5 text-xs leading-5">{f.body}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
