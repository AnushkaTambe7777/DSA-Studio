import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Binary,
  BookOpen,
  Boxes,
  Braces,
  ChevronRight,
  Code2,
  GitBranch,
  Layers3,
  Play,
  Route,
  Sparkles,
  StepForward,
  Workflow,
} from 'lucide-react';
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
  tag: string;
  icon: React.ReactNode;
  visual: React.ReactNode;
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

const accent = {
  blue: {
    text: 'text-neon-blue',
    soft: 'text-neon-blue/80',
    border: 'border-neon-blue/25',
    bg: 'bg-neon-blue/10',
    bar: 'from-neon-blue to-cyan-300',
    glow: 'shadow-[0_0_30px_rgba(56,189,248,0.12)]',
  },
  green: {
    text: 'text-neon-green',
    soft: 'text-neon-green/80',
    border: 'border-neon-green/25',
    bg: 'bg-neon-green/10',
    bar: 'from-neon-green to-emerald-300',
    glow: 'shadow-[0_0_30px_rgba(74,222,128,0.12)]',
  },
  orange: {
    text: 'text-neon-orange',
    soft: 'text-neon-orange/80',
    border: 'border-neon-orange/25',
    bg: 'bg-neon-orange/10',
    bar: 'from-neon-orange to-amber-300',
    glow: 'shadow-[0_0_30px_rgba(251,146,60,0.12)]',
  },
} as const;

const ArrayVisual = () => (
  <div className="mt-4 flex gap-1.5">
    {[8, 3, 14, 6].map((v, i) => (
      <div key={i} className={`flex h-9 w-9 items-center justify-center rounded-lg border font-mono text-xs ${i === 1 ? 'border-neon-blue/60 bg-neon-blue/15 text-neon-blue' : 'border-white/10 bg-white/5 text-slate-300'}`}>{v}</div>
    ))}
  </div>
);
const ListVisual = () => (
  <div className="mt-4 flex items-center gap-1.5">
    {[4, 9, 2].map((v, i) => (
      <React.Fragment key={i}>
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-neon-green/35 bg-neon-green/10 font-mono text-xs text-neon-green">{v}</div>
        {i < 2 && <div className="h-px w-4 bg-neon-green/40" />}
      </React.Fragment>
    ))}
  </div>
);
const StackVisual = () => (
  <div className="mt-4 flex w-20 flex-col gap-1.5">
    {[7, 5, 2].map((v, i) => (
      <div key={i} className={`flex h-7 items-center justify-center rounded-md border font-mono text-xs ${i === 0 ? 'border-neon-orange/60 bg-neon-orange/15 text-neon-orange' : 'border-white/10 bg-white/5 text-slate-300'}`}>{v}</div>
    ))}
  </div>
);
const QueueVisual = () => (
  <div className="mt-4 flex items-center gap-1.5">
    {['F', '·', '·', 'R'].map((v, i) => (
      <div key={i} className={`flex h-9 w-8 items-center justify-center rounded-lg border text-xs ${i === 0 ? 'border-neon-blue/60 bg-neon-blue/15 font-semibold text-neon-blue' : i === 3 ? 'border-neon-orange/50 bg-neon-orange/10 font-semibold text-neon-orange' : 'border-white/10 bg-white/5 font-mono text-slate-500'}`}>{v === '·' ? (i === 1 ? '1' : '4') : v}</div>
    ))}
  </div>
);

const LabScene: React.FC = () => (
  <div className="relative h-full min-h-[320px] overflow-hidden rounded-[28px] border border-white/10 bg-dark-950/60 p-5 lg:min-h-[420px]">
    <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 30% 20%, rgba(56,189,248,0.16), transparent 35%), radial-gradient(circle at 80% 70%, rgba(74,222,128,0.12), transparent 30%), radial-gradient(circle at 20% 85%, rgba(251,146,60,0.1), transparent 25%)' }} />
    <div className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: 'linear-gradient(rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.06) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
    <div className="relative flex h-full flex-col">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-neon-green shadow-[0_0_10px_rgba(74,222,128,0.8)]" />
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-slate-400">Live execution trace</p>
        </div>
        <span className="rounded-full border border-neon-blue/25 bg-neon-blue/10 px-2.5 py-1 text-[10px] text-neon-blue">step 03 / 08</span>
      </div>

      <div className="mt-5 grid flex-1 gap-4">
        <div className="panel-muted rounded-2xl p-4">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-slate-500"><span>Array · compare & swap</span><span className="text-neon-orange">active</span></div>
          <div className="mt-3 flex items-end gap-2">
            {[4, 7, 2, 9, 5].map((v, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <motion.div initial={{ y: 0 }} animate={{ y: i === 1 || i === 2 ? -3 : 0 }} transition={{ duration: 1.6, repeat: Infinity, repeatType: 'mirror', delay: i * 0.1 }} className={`flex h-10 w-10 items-center justify-center rounded-xl border font-mono text-sm ${i === 1 || i === 2 ? 'border-neon-blue bg-neon-blue/15 text-white' : i === 3 ? 'border-neon-green/40 bg-neon-green/10 text-neon-green' : 'border-white/10 bg-dark-800/60 text-slate-200'}`}>{v}</motion.div>
                <span className="text-[9px] text-slate-500">{i}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="panel-muted rounded-2xl p-4">
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Queue · FIFO</p>
            <div className="mt-3 flex items-center gap-1.5">
              {['F', '12', '7', 'R'].map((v, i) => (
                <div key={i} className={`flex h-8 w-8 items-center justify-center rounded-lg border text-[11px] ${i === 0 ? 'border-neon-blue/50 bg-neon-blue/10 font-semibold text-neon-blue' : i === 3 ? 'border-neon-orange/50 bg-neon-orange/10 font-semibold text-neon-orange' : 'border-white/10 bg-dark-800/50 font-mono text-slate-200'}`}>{v}</div>
              ))}
            </div>
            <p className="mt-2 text-[11px] text-slate-400">enqueue rear · dequeue front</p>
          </div>
          <div className="panel-muted rounded-2xl p-4">
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Stack · LIFO</p>
            <div className="mt-2 flex flex-col gap-1.5">
              {['31', '18', '9'].map((v, i) => (
                <div key={i} className={`flex h-7 items-center justify-center rounded-md border font-mono text-[11px] ${i === 0 ? 'border-neon-orange/60 bg-neon-orange/15 text-neon-orange' : 'border-white/10 bg-dark-800/50 text-slate-300'}`}>{v}</div>
              ))}
            </div>
            <p className="mt-2 text-[11px] text-slate-400">push / pop at TOP</p>
          </div>
        </div>

        <div className="panel-muted rounded-2xl p-4">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-slate-500"><Activity size={12} className="text-neon-green" /> Dry run notes</div>
          <p className="mt-2 text-sm leading-6 text-slate-200">Compare a[1]=7 with a[2]=2 → swap. Update pointers, record the state, advance to the next iteration.</p>
        </div>
      </div>
    </div>
  </div>
);

const DryRunStrip: React.FC = () => {
  const steps = [
    { op: 'Compare', detail: 'arr[1] > arr[2] → condition true', tone: 'blue' as const },
    { op: 'Swap', detail: 'exchange 7 ↔ 2, moves +1', tone: 'orange' as const },
    { op: 'Advance', detail: 'increment j, inspect next pair', tone: 'green' as const },
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {steps.map((s, i) => (
        <div key={s.op} className="panel-muted relative overflow-hidden rounded-2xl p-4">
          <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${accent[s.tone].bar} opacity-70`} />
          <div className="flex items-center justify-between">
            <span className={`text-[10px] font-semibold uppercase tracking-[0.22em] ${accent[s.tone].text}`}>{s.op}</span>
            <span className="font-mono text-[10px] text-slate-500">0{i + 1}</span>
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-300">{s.detail}</p>
        </div>
      ))}
    </div>
  );
};

const Dashboard: React.FC = () => {
  const modules = useMemo<ModuleDef[]>(
    () => [
      { key: 'arrays', name: 'Arrays', path: '/arrays', storageKey: 'dsa-studio:arrays:completed', lessons: arrayLessons, desc: 'Contiguous memory, indexing, traversal, searching, sorting, and patterns.', accent: 'blue', tag: 'Foundations', icon: <Boxes size={18} />, visual: <ArrayVisual /> },
      { key: 'linked-lists', name: 'Linked Lists', path: '/linked-lists', storageKey: 'dsa-studio:linked-lists:completed', lessons: linkedListLessons, desc: 'Nodes, pointers, dynamic connections, and pointer-driven algorithms.', accent: 'green', tag: 'Pointers', icon: <GitBranch size={18} />, visual: <ListVisual /> },
      { key: 'stacks', name: 'Stacks', path: '/stacks', storageKey: 'dsa-studio:stacks:completed', lessons: stackLessons, desc: 'LIFO behavior for expressions, backtracking, recursion, and monotonic logic.', accent: 'orange', tag: 'LIFO', icon: <Layers3 size={18} />, visual: <StackVisual /> },
      { key: 'queues', name: 'Queues', path: '/queues', storageKey: 'dsa-studio:queues:completed', lessons: queueLessons, desc: 'FIFO flow, circular & priority queues, BFS, windows, and scheduling.', accent: 'blue', tag: 'FIFO', icon: <Workflow size={18} />, visual: <QueueVisual /> },
    ],
    [],
  );

  const moduleStats = useMemo(() => {
    return modules.map((m) => {
      const completedSet = loadCompleted(m.storageKey);
      const completedCount = m.lessons.filter((l) => completedSet.has(l.id)).length;
      const percent = m.lessons.length ? Math.round((completedCount / m.lessons.length) * 100) : 0;
      const next = m.lessons.find((l) => !completedSet.has(l.id)) ?? m.lessons[0];
      return { ...m, completedCount, percent, next };
    });
  }, [modules]);

  const totals = useMemo(() => {
    const totalLessons = moduleStats.reduce((s, m) => s + m.lessons.length, 0);
    const lessonsCompleted = moduleStats.reduce((s, m) => s + m.completedCount, 0);
    const overallPercent = totalLessons ? Math.round((lessonsCompleted / totalLessons) * 100) : 0;
    return { availableModules: moduleStats.length, totalLessons, lessonsCompleted, overallPercent };
  }, [moduleStats]);

  const continueTarget = useMemo(() => {
    const inProgress = moduleStats.find((m) => m.completedCount > 0 && m.completedCount < m.lessons.length);
    if (inProgress) return inProgress;
    const completedSome = moduleStats.find((m) => m.completedCount > 0);
    return completedSome ?? null;
  }, [moduleStats]);

  const firstModule = moduleStats[0];

  return (
    <div className="space-y-8 lg:space-y-10">
      {/* Hero */}
      <section className="grid gap-5 xl:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)] xl:items-stretch">
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-dark-850/90 via-dark-950/95 to-dark-900/90 p-6 lg:p-8">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-neon-blue/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-10 h-64 w-64 rounded-full bg-neon-green/10 blur-3xl" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-slate-300">
              <Sparkles size={13} className="text-neon-green" /> DSA Studio
            </div>
            <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.05] text-white sm:text-5xl lg:text-[3.4rem]">
              Think in Algorithms.
              <span className="block accent-text">See How They Work.</span>
            </h1>
            <p className="subtle-text mt-5 max-w-xl text-base leading-7 sm:text-lg">
              Explore data structures, experiment with algorithms, and understand every step of execution through interactive visual learning.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#modules" className="inline-flex items-center gap-2 rounded-2xl bg-neon-blue/15 px-5 py-3 text-sm font-semibold text-white ring-1 ring-inset ring-neon-blue/35 transition-all hover:-translate-y-0.5 hover:bg-neon-blue/20 hover:ring-neon-blue/50">
                Explore Courses <ArrowUpRight size={16} />
              </a>
              <Link to={continueTarget ? `${continueTarget.path}?lesson=${continueTarget.next.id}` : '/arrays'} className="control-button inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold text-slate-100">
                <Play size={15} className="text-neon-green" /> Continue Learning
              </Link>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: 'Modules', value: String(totals.availableModules), hint: 'available now', tone: 'blue' as const, icon: <Boxes size={15} /> },
                { label: 'Lessons', value: String(totals.totalLessons), hint: 'interactive lessons', tone: 'blue' as const, icon: <BookOpen size={15} /> },
                { label: 'Completed', value: String(totals.lessonsCompleted), hint: 'lessons finished', tone: 'green' as const, icon: <StepForward size={15} /> },
                { label: 'Progress', value: `${totals.overallPercent}%`, hint: 'overall completion', tone: 'orange' as const, icon: <Activity size={15} /> },
              ].map((s) => {
                const a = accent[s.tone];
                return (
                  <div key={s.label} className={`rounded-2xl border ${a.border} bg-dark-950/40 p-4`}>
                    <div className={`flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] ${a.soft}`}>{s.icon} {s.label}</div>
                    <p className={`mt-2 text-2xl font-semibold ${a.text}`}>{s.value}</p>
                    <p className="mt-0.5 text-[11px] text-slate-500">{s.hint}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {['Detailed Dry Run', 'C++ · Python · Java', 'Step-by-step execution', 'Complexity insights'].map((chip) => (
                <span key={chip} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300">{chip}</span>
              ))}
            </div>
          </div>
        </div>

        <LabScene />
      </section>

      {/* Continue + Dry Run */}
      <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="panel rounded-3xl p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-neon-blue">Continue Learning</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">{continueTarget ? 'Resume your path' : 'Begin your path'}</h2>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-neon-blue/25 bg-neon-blue/10 text-neon-blue"><Route size={18} /></div>
          </div>

          {continueTarget ? (
            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border border-white/8 bg-dark-950/40 p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-full border px-3 py-1 text-xs font-medium ${accent[continueTarget.accent].border} ${accent[continueTarget.accent].bg} ${accent[continueTarget.accent].text}`}>{continueTarget.name}</span>
                  <span className="text-xs text-slate-400">Lesson {continueTarget.next.number} of {continueTarget.lessons.length}</span>
                </div>
                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-slate-500">Up next</p>
                <p className="mt-1 text-xl font-semibold text-white">{continueTarget.next.title}</p>
                <div className="mt-4">
                  <div className="flex items-center justify-between text-[11px] text-slate-400"><span>{continueTarget.completedCount} completed</span><span className={accent[continueTarget.accent].text}>{continueTarget.percent}%</span></div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/8"><div className={`h-full rounded-full bg-gradient-to-r ${accent[continueTarget.accent].bar}`} style={{ width: `${continueTarget.percent}%` }} /></div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to={`${continueTarget.path}?lesson=${continueTarget.next.id}`} className="inline-flex items-center gap-2 rounded-xl border border-neon-blue/35 bg-neon-blue/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neon-blue/15">
                  Continue Learning <ChevronRight size={16} />
                </Link>
                <Link to={continueTarget.path} className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/8">
                  View module
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-5 rounded-2xl border border-dashed border-white/12 bg-dark-950/30 p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-neon-green/30 bg-neon-green/10 text-neon-green"><Play size={18} /></div>
                <div>
                  <p className="text-lg font-semibold text-white">No progress yet</p>
                  <p className="text-sm text-slate-400">Start with Arrays and watch your first algorithm execute step by step.</p>
                </div>
              </div>
              <Link to="/arrays" className="mt-5 inline-flex items-center gap-2 rounded-xl border border-neon-green/35 bg-neon-green/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neon-green/15">
                Start with Arrays <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </div>

        <div className="panel rounded-3xl p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-neon-green">Inside the Algorithm Lab</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Detailed Dry Run</h2>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-neon-green/25 bg-neon-green/10 text-neon-green"><Activity size={18} /></div>
          </div>
          <p className="subtle-text mt-3 text-sm leading-6">Follow every iteration with live state, pointer movement, and clear reasoning — the core of how DSA Studio teaches algorithms.</p>
          <div className="mt-5"><DryRunStrip /></div>
          <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl border border-white/8 bg-dark-950/40 p-4">
            <div className="flex -space-x-2">
              {['#38bdf8', '#4ade80', '#fb923c'].map((c, i) => (<span key={i} className="h-7 w-7 rounded-full border-2 border-dark-900" style={{ background: `${c}33`, boxShadow: `inset 0 0 0 1px ${c}66` }} />))}
            </div>
            <p className="flex-1 text-sm text-slate-300">Open any lesson’s visualizer and launch <span className="text-white">Visualize in Detail</span> to trace execution.</p>
            <Link to={firstModule.path} className="inline-flex items-center gap-1.5 text-sm font-medium text-neon-blue hover:text-neon-blue/80">Try it live <ArrowRight size={14} /></Link>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section id="modules" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-neon-orange">Explore Learning Modules</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Pick a data structure</h2>
            <p className="subtle-text mt-2 max-w-2xl text-sm leading-6">Each module pairs guided lessons with interactive visualizers and step-by-step dry runs.</p>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-400 sm:flex"><Binary size={13} className="text-neon-blue" /> {totals.availableModules} modules · {totals.totalLessons} lessons</div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {moduleStats.map((m, idx) => {
            const a = accent[m.accent];
            return (
              <Link key={m.key} to={m.path} className={`topic-card panel group relative flex flex-col overflow-hidden rounded-3xl p-5 sm:p-6 ${a.glow}`}>
                <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full opacity-20 blur-3xl" style={{ background: m.accent === 'blue' ? '#38bdf8' : m.accent === 'green' ? '#4ade80' : '#fb923c' }} />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl border ${a.border} ${a.bg} ${a.text}`}>{m.icon}</div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-semibold text-white">{m.name}</h3>
                        <span className={`rounded-full border ${a.border} ${a.bg} px-2 py-0.5 text-[10px] font-medium ${a.text}`}>{m.tag}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500">{m.lessons.length} lessons · {m.completedCount} completed</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-slate-600">0{idx + 1}</span>
                </div>

                <p className="subtle-text relative mt-4 max-w-xl text-sm leading-6">{m.desc}</p>
                <div className="relative">{m.visual}</div>

                <div className="relative mt-5">
                  <div className="flex items-center justify-between text-[11px] text-slate-400"><span>Progress</span><span className={a.text}>{m.percent}%</span></div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/8"><div className={`h-full rounded-full bg-gradient-to-r ${a.bar} transition-all duration-500`} style={{ width: `${m.percent}%` }} /></div>
                </div>

                <div className="relative mt-5 flex items-center justify-between">
                  <span className={`inline-flex items-center gap-1.5 text-sm font-medium ${a.text}`}>Explore Module <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span>
                  <span className="text-xs text-slate-500">Next: {m.next.title.length > 26 ? `${m.next.title.slice(0, 26)}…` : m.next.title}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Experience */}
      <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-dark-900/60 p-6 lg:p-8">
        <div className="pointer-events-none absolute inset-0 opacity-50" style={{ backgroundImage: 'radial-gradient(circle at 10% 20%, rgba(74,222,128,0.12), transparent 28%), radial-gradient(circle at 90% 80%, rgba(56,189,248,0.1), transparent 28%)' }} />
        <div className="relative grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-neon-green">Learning Experience</p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-4xl">Learn by Watching.<br /><span className="accent-text">Understand by Doing.</span></h2>
            <p className="subtle-text mt-4 max-w-md text-sm leading-7">Not a textbook, not a slideshow — an execution lab where every concept can be seen, stepped through, and reasoned about in real time.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300"><Braces size={14} className="text-neon-blue" /> Real algorithm traces</span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300"><Code2 size={14} className="text-neon-orange" /> Code alongside visuals</span>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { icon: <Play size={17} />, title: 'Step-by-step execution', body: 'Play, pause, and move through each operation to see exactly how state changes.', tone: 'blue' as const },
              { icon: <Activity size={17} />, title: 'Detailed Dry Run', body: 'Inspect iterations, live variables, pointers, and explanations in one timeline.', tone: 'green' as const },
              { icon: <Layers3 size={17} />, title: 'Interactive visualizations', body: 'Arrays, nodes, stacks, queues, grids, and trees rendered as living structures.', tone: 'orange' as const },
              { icon: <Code2 size={17} />, title: 'Multiple languages', body: 'Follow the same logic in C++, Python, and Java while the visual runs.', tone: 'blue' as const },
              { icon: <Workflow size={17} />, title: 'Complexity analysis', body: 'Connect visual behavior to time and space costs for operations and algorithms.', tone: 'green' as const },
              { icon: <Sparkles size={17} />, title: 'Interview-ready patterns', body: 'Practice classic problems and queue/stack patterns with guided execution.', tone: 'orange' as const },
            ].map((f) => {
              const a = accent[f.tone];
              return (
                <div key={f.title} className="panel-muted group rounded-2xl p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/15">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-xl border ${a.border} ${a.bg} ${a.text}`}>{f.icon}</div>
                  <h3 className="mt-3 text-sm font-semibold text-white">{f.title}</h3>
                  <p className="subtle-text mt-1.5 text-xs leading-5">{f.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
