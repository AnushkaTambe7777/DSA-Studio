import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Binary, Boxes, Code2, Eye, Pause, Play, RotateCcw, Search, StepForward } from "lucide-react";
import { arrayCourse, arrayLessons } from "../content/arrays/course";
import { linkedListCourse, linkedListLessons } from "../content/linked-lists/course";
import { stackCourse, stackLessons } from "../content/stacks/course";
import { queueCourse, queueLessons } from "../content/queues/course";
import { graphCourse, graphLessons } from "../content/graphs/course";
import { treeCourse, treeLessons } from "../content/trees/course";

type LessonLike = { id: string; number: number; title: string };
type Accent = "blue" | "green" | "orange";
type ModuleDef = {
  key: "arrays" | "linked-lists" | "stacks" | "queues" | "graphs" | "trees";
  num: string;
  name: string;
  path: string;
  storageKey: string;
  lessons: LessonLike[];
  desc: string;
  accent: Accent;
  visual: React.ReactNode;
};

const loadCompleted = (key: string): Set<string> => {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return new Set();
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((v): v is string => typeof v === "string"));
  } catch {
    return new Set();
  }
};

const A = {
  blue: { text: "text-neon-blue", border: "border-neon-blue/30", bg: "bg-neon-blue/10", bar: "from-neon-blue to-cyan-300", glow: "rgba(56,189,248,0.22)", ring: "group-hover:ring-neon-blue/40" },
  green: { text: "text-neon-green", border: "border-neon-green/30", bg: "bg-neon-green/10", bar: "from-neon-green to-emerald-300", glow: "rgba(74,222,128,0.22)", ring: "group-hover:ring-neon-green/40" },
  orange: { text: "text-neon-orange", border: "border-neon-orange/30", bg: "bg-neon-orange/10", bar: "from-neon-orange to-amber-300", glow: "rgba(251,146,60,0.22)", ring: "group-hover:ring-neon-orange/40" },
} as const;

const ArrayIllustration = ({ accent = "blue" }: { accent?: Accent }) => {
  const hi = accent === "blue" ? "border-neon-blue bg-neon-blue/20 text-white shadow-[0_0_14px_rgba(56,189,248,0.35)]" : "border-neon-green bg-neon-green/20 text-white";
  return (
    <div className="relative mt-4">
      <div className="flex gap-1.5">
        {[12, 7, 25, 3, 18].map((v, i) => (
          <div key={i} className="flex flex-col items-center gap-1">
            <div className={`flex h-9 w-9 items-center justify-center rounded-lg border font-mono text-xs ${i === 2 ? hi : "border-white/10 bg-white/5 text-slate-300"}`}>{v}</div>
            <span className={`text-[9px] font-mono ${i === 2 ? "text-neon-blue" : "text-slate-600"}`}>[{i}]</span>
          </div>
        ))}
      </div>
      <div className="mt-1 text-[9px] uppercase tracking-[0.18em] text-slate-500">contiguous cells · highlighted index</div>
    </div>
  );
};

const ListIllustration = () => (
  <div className="relative mt-4">
    <div className="flex items-center gap-1">
      {[{ v: 10, a: "0x1A" }, { v: 20, a: "0x3F" }, { v: 30, a: "0x7C" }].map((n, i) => (
        <React.Fragment key={i}>
          <div className="flex items-center rounded-lg border border-neon-green/35 bg-neon-green/10 px-2 py-1.5">
            <span className="font-mono text-xs text-white">{n.v}</span>
            <span className="mx-1.5 h-4 w-px bg-neon-green/30" />
            <span className="font-mono text-[9px] text-neon-green/80">next</span>
          </div>
          <svg width="22" height="10" viewBox="0 0 22 10" className="text-neon-green/60">
            <line x1="0" y1="5" x2="16" y2="5" stroke="currentColor" strokeWidth="1.5" />
            <polygon points="15,2 21,5 15,8" fill="currentColor" />
          </svg>
        </React.Fragment>
      ))}
      <span className="rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-[10px] text-slate-500">NULL</span>
    </div>
    <div className="mt-2 text-[9px] uppercase tracking-[0.18em] text-slate-500">nodes + pointer arrows</div>
  </div>
);

const StackIllustration = () => (
  <div className="relative mt-4 flex items-end gap-3">
    <div className="flex w-20 flex-col-reverse gap-1.5">
      {[{ v: 10 }, { v: 20 }, { v: 35 }].map((n, i) => (
        <div key={i} className={`flex h-8 items-center justify-center rounded-md border font-mono text-xs ${i === 2 ? "border-neon-orange/70 bg-neon-orange/15 text-neon-orange shadow-[0_0_12px_rgba(251,146,60,0.25)]" : "border-white/10 bg-white/5 text-slate-300"}`}>{n.v}</div>
      ))}
      <div className="h-1 rounded-b-md bg-white/10" />
    </div>
    <div className="flex flex-col justify-start pb-8">
      <div className="flex items-center gap-1.5">
        <svg width="18" height="10" viewBox="0 0 18 10" className="text-neon-orange"><line x1="18" y1="5" x2="4" y2="5" stroke="currentColor" strokeWidth="1.5" /><polygon points="5,2 0,5 5,8" fill="currentColor" /></svg>
        <span className="rounded border border-neon-orange/40 bg-neon-orange/10 px-1.5 py-0.5 text-[9px] font-semibold tracking-wider text-neon-orange">TOP</span>
      </div>
      <span className="mt-6 text-[9px] uppercase tracking-[0.18em] text-slate-500">LIFO · vertical</span>
    </div>
  </div>
);

const QueueIllustration = () => (
  <div className="relative mt-4">
    <div className="flex items-center gap-1.5">
      <div className="flex flex-col items-center gap-1">
        <span className="text-[9px] font-semibold tracking-wider text-neon-blue">FRONT</span>
        <svg width="10" height="12" viewBox="0 0 10 12" className="text-neon-blue"><line x1="5" y1="0" x2="5" y2="8" stroke="currentColor" strokeWidth="1.5" /><polygon points="2,7 5,12 8,7" fill="currentColor" /></svg>
      </div>
      {[5, 12, 8, 3].map((v, i) => (
        <div key={i} className={`flex h-9 w-9 items-center justify-center rounded-lg border font-mono text-xs ${i === 0 ? "border-neon-blue/60 bg-neon-blue/15 text-neon-blue" : i === 3 ? "border-neon-orange/50 bg-neon-orange/10 text-neon-orange" : "border-white/10 bg-white/5 text-slate-300"}`}>{v}</div>
      ))}
      <div className="flex flex-col items-center gap-1">
        <span className="text-[9px] font-semibold tracking-wider text-neon-orange">REAR</span>
        <svg width="10" height="12" viewBox="0 0 10 12" className="text-neon-orange"><line x1="5" y1="0" x2="5" y2="8" stroke="currentColor" strokeWidth="1.5" /><polygon points="2,7 5,12 8,7" fill="currentColor" /></svg>
      </div>
    </div>
    <div className="mt-2 text-[9px] uppercase tracking-[0.18em] text-slate-500">horizontal · FRONT & REAR</div>
  </div>
);

const GraphIllustration = () => (
  <div className="relative mt-4">
    <svg viewBox="0 0 240 88" className="h-20 w-full" role="img" aria-label="Graph nodes and edges">
      <g stroke="rgba(74,222,128,0.45)" strokeWidth="1.4">
        <line x1="34" y1="48" x2="88" y2="22" />
        <line x1="34" y1="48" x2="92" y2="66" />
        <line x1="88" y1="22" x2="146" y2="36" />
        <line x1="92" y1="66" x2="146" y2="36" />
        <line x1="146" y1="36" x2="202" y2="58" />
        <line x1="92" y1="66" x2="202" y2="58" />
      </g>
      {[
        { x: 34, y: 48, label: "A", active: false },
        { x: 88, y: 22, label: "B", active: true },
        { x: 92, y: 66, label: "C", active: false },
        { x: 146, y: 36, label: "D", active: true },
        { x: 202, y: 58, label: "E", active: false },
      ].map((node) => (
        <g key={node.label}>
          <circle cx={node.x} cy={node.y} r="12" fill={node.active ? "rgba(74,222,128,0.18)" : "rgba(15,23,42,0.9)"} stroke={node.active ? "rgba(74,222,128,0.8)" : "rgba(148,163,184,0.35)"} strokeWidth="1.4" />
          <text x={node.x} y={node.y + 3.5} textAnchor="middle" className="fill-slate-200 font-mono" fontSize="9">{node.label}</text>
        </g>
      ))}
    </svg>
    <div className="mt-1 text-[9px] uppercase tracking-[0.18em] text-slate-500">vertices + weighted relationships</div>
  </div>
);

const TreeIllustration = () => (
  <div className="relative mt-4">
    <svg viewBox="0 0 240 92" className="h-20 w-full" role="img" aria-label="Binary tree nodes and edges">
      <g stroke="rgba(251,146,60,0.45)" strokeWidth="1.4">
        <line x1="120" y1="14" x2="74" y2="42" />
        <line x1="120" y1="14" x2="166" y2="42" />
        <line x1="74" y1="42" x2="46" y2="74" />
        <line x1="74" y1="42" x2="102" y2="74" />
        <line x1="166" y1="42" x2="138" y2="74" />
        <line x1="166" y1="42" x2="194" y2="74" />
      </g>
      {[
        { x: 120, y: 14, label: "8", active: true },
        { x: 74, y: 42, label: "4", active: false },
        { x: 166, y: 42, label: "12", active: false },
        { x: 46, y: 74, label: "2", active: false },
        { x: 102, y: 74, label: "6", active: false },
        { x: 138, y: 74, label: "10", active: false },
        { x: 194, y: 74, label: "14", active: false },
      ].map((node) => (
        <g key={node.label}>
          <circle cx={node.x} cy={node.y} r="11" fill={node.active ? "rgba(251,146,60,0.18)" : "rgba(15,23,42,0.9)"} stroke={node.active ? "rgba(251,146,60,0.85)" : "rgba(148,163,184,0.35)"} strokeWidth="1.4" />
          <text x={node.x} y={node.y + 3.5} textAnchor="middle" className="fill-slate-200 font-mono" fontSize="9">{node.label}</text>
        </g>
      ))}
    </svg>
    <div className="mt-1 text-[9px] uppercase tracking-[0.18em] text-slate-500">hierarchy - root to leaf paths</div>
  </div>
);

const LinearSearchHero: React.FC = () => {
  const arr = [12, 7, 25, 3, 18, 9];
  const target = 18;
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<"scan" | "found" | "reset">("scan");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = window.setTimeout(() => {
      if (phase === "scan") {
        if (arr[idx] === target) setPhase("found");
        else if (idx < arr.length - 1) setIdx((i) => i + 1);
        else setPhase("reset");
      } else if (phase === "found") {
        setPhase("reset");
      } else {
        setIdx(0);
        setPhase("scan");
      }
    }, phase === "found" ? 1400 : phase === "reset" ? 900 : 850);
    return () => window.clearTimeout(t);
  }, [idx, phase, paused]);

  const step = phase === "reset" ? arr.length : idx + 1;
  const status = phase === "found" ? "Target found" : phase === "reset" ? "Scan complete" : `Comparing arr[${idx}] with ${target}`;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-dark-950/70 p-4 sm:p-5">
      <div className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(rgba(148,163,184,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.05) 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
      <div className="relative">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-neon-green shadow-[0_0_10px_rgba(74,222,128,0.8)]" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-400">Linear Search · live trace</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-neon-blue/25 bg-neon-blue/10 px-2.5 py-1 font-mono text-[10px] text-neon-blue">step {Math.min(step, arr.length)} / {arr.length}</span>
            <button type="button" onClick={() => setPaused((p) => !p)} className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-white" aria-label={paused ? "Play" : "Pause"}>
              {paused ? <Play size={12} /> : <Pause size={12} />}
            </button>
            <button type="button" onClick={() => { setIdx(0); setPhase("scan"); }} className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-white" aria-label="Reset">
              <RotateCcw size={12} />
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-end gap-2 sm:gap-2.5">
          {arr.map((v, i) => {
            const isCurrent = phase !== "reset" && i === idx;
            const isFound = phase === "found" && i === idx;
            const isPast = phase === "scan" ? i < idx : phase === "found" ? i < idx : false;
            return (
              <div key={i} className="flex flex-col items-center gap-1.5">
                <div className="h-4">
                  {isCurrent && (
                    <span className={`rounded px-1.5 py-0.5 text-[9px] font-semibold ${isFound ? "bg-neon-green/20 text-neon-green" : "bg-neon-blue/20 text-neon-blue"}`}>{isFound ? "match" : "current"}</span>
                  )}
                </div>
                <div className={`relative flex h-11 w-11 items-center justify-center rounded-xl border font-mono text-sm transition-all duration-300 sm:h-12 sm:w-12 ${isFound ? "border-neon-green bg-neon-green/20 text-white shadow-[0_0_18px_rgba(74,222,128,0.35)]" : isCurrent ? "border-neon-blue bg-neon-blue/15 text-white shadow-[0_0_16px_rgba(56,189,248,0.3)] -translate-y-1" : isPast ? "border-white/10 bg-white/[0.03] text-slate-500" : "border-white/10 bg-dark-800/60 text-slate-200"}`}>
                  {v}
                  {isCurrent && !isFound && <span className="absolute -inset-px rounded-xl border border-neon-blue/40 animate-pulse" />}
                </div>
                <span className="font-mono text-[9px] text-slate-500">[{i}]</span>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-white/8 bg-white/[0.03] p-3">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-[0.18em] text-slate-500">Target</span>
            <span className="flex h-7 min-w-[1.75rem] items-center justify-center rounded-md border border-neon-orange/50 bg-neon-orange/15 px-2 font-mono text-xs font-semibold text-neon-orange">{target}</span>
          </div>
          <div className="h-4 w-px bg-white/10 hidden sm:block" />
          <p className={`text-xs ${phase === "found" ? "text-neon-green" : "text-slate-300"}`}>{status}{phase === "found" ? ` at index ${idx}.` : phase === "scan" ? "…" : "."}</p>
        </div>

        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/8">
          <div className={`h-full rounded-full bg-gradient-to-r ${phase === "found" ? "from-neon-green to-emerald-300" : "from-neon-blue to-cyan-300"} transition-all duration-500`} style={{ width: `${(Math.min(step, arr.length) / arr.length) * 100}%` }} />
        </div>
      </div>
    </div>
  );
};

const Dashboard: React.FC = () => {
  const modules = useMemo<ModuleDef[]>(
    () => [
      { key: "arrays", num: "01", name: "Arrays", path: "/arrays", storageKey: "dsa-studio:arrays:completed", lessons: arrayLessons, desc: "Contiguous memory, indexing, traversal, searching, sorting, and patterns.", accent: "blue", visual: <ArrayIllustration accent="blue" /> },
      { key: "linked-lists", num: "02", name: "Linked Lists", path: "/linked-lists", storageKey: "dsa-studio:linked-lists:completed", lessons: linkedListLessons, desc: "Nodes, pointers, dynamic connections, and classic pointer algorithms.", accent: "green", visual: <ListIllustration /> },
      { key: "stacks", num: "03", name: "Stacks", path: "/stacks", storageKey: "dsa-studio:stacks:completed", lessons: stackLessons, desc: "LIFO behavior for expressions, parsing, backtracking, and monotonic logic.", accent: "orange", visual: <StackIllustration /> },
      { key: "queues", num: "04", name: "Queues", path: "/queues", storageKey: "dsa-studio:queues:completed", lessons: queueLessons, desc: "FIFO flow, circular & priority queues, BFS, windows, and scheduling.", accent: "blue", visual: <QueueIllustration /> },
      { key: "graphs", num: "05", name: "Graphs", path: "/graphs", storageKey: "dsa-studio:graphs:completed", lessons: graphLessons, desc: "Traversal, shortest paths, spanning trees, connectivity, and SCCs.", accent: "green", visual: <GraphIllustration /> },
      { key: "trees", num: "06", name: "Trees", path: "/trees", storageKey: "dsa-studio:trees:completed", lessons: treeLessons, desc: "Traversals, BSTs, AVL rotations, heaps, tries, segment trees, and Fenwick trees.", accent: "orange", visual: <TreeIllustration /> },
    ],
    [],
  );

  type SearchItem = { id: string; title: string; module: string; path: string; section: string };
  const searchItems = useMemo<SearchItem[]>(() => {
    const collect = (
      course: { title: string; lessons: { id: string; title: string }[] }[],
      module: string,
      path: string,
    ) => course.flatMap((sec) => sec.lessons.map((l) => ({ id: l.id, title: l.title, module, path, section: sec.title })));
    return [
      ...collect(arrayCourse, "Arrays", "/arrays"),
      ...collect(linkedListCourse, "Linked Lists", "/linked-lists"),
      ...collect(stackCourse, "Stacks", "/stacks"),
      ...collect(queueCourse, "Queues", "/queues"),
      ...collect(graphCourse, "Graphs", "/graphs"),
      ...collect(treeCourse, "Trees", "/trees"),
    ];
  }, []);

  const [algoQuery, setAlgoQuery] = useState("");
  const [algoOpen, setAlgoOpen] = useState(false);
  const algoWrapRef = useRef<HTMLDivElement>(null);

  const filteredAlgos = useMemo(() => {
    const q = algoQuery.trim().toLowerCase();
    if (!q) return [];
    return searchItems.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.module.toLowerCase().includes(q) ||
        a.section.toLowerCase().includes(q),
    );
  }, [searchItems, algoQuery]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (algoWrapRef.current && !algoWrapRef.current.contains(e.target as Node)) setAlgoOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const moduleStats = useMemo(() => {
    return modules.map((m) => {
      const completedSet = loadCompleted(m.storageKey);
      const completedCount = m.lessons.filter((l) => completedSet.has(l.id)).length;
      const percent = m.lessons.length ? Math.round((completedCount / m.lessons.length) * 100) : 0;
      const next = m.lessons.find((l) => !completedSet.has(l.id)) ?? m.lessons[m.lessons.length - 1];
      return { ...m, completedCount, percent, next };
    });
  }, [modules]);

  const continueTarget = useMemo(() => {
    const inProgress = moduleStats.find((m) => m.completedCount > 0 && m.completedCount < m.lessons.length);
    if (inProgress) return inProgress;
    return null;
  }, [moduleStats]);

  const totals = useMemo(() => {
    const totalLessons = moduleStats.reduce((s, m) => s + m.lessons.length, 0);
    const lessonsCompleted = moduleStats.reduce((s, m) => s + m.completedCount, 0);
    return { totalLessons, lessonsCompleted };
  }, [moduleStats]);

  return (
    <div className="space-y-10 lg:space-y-14">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-dark-850/80 via-dark-950 to-dark-900/80 p-5 sm:p-7 lg:p-8">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-neon-blue/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 top-1/3 h-64 w-64 rounded-full bg-neon-green/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-neon-orange/10 blur-3xl" />
        <div className="relative grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-slate-300">
              <Binary size={12} className="text-neon-green" /> Algorithm Playground
            </div>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.05] text-white sm:text-5xl lg:text-[3.25rem]">
              Understand the Logic.
              <span className="block accent-text">Master the Execution.</span>
            </h1>
            <p className="subtle-text mt-5 max-w-lg text-base leading-7 sm:text-lg">
              Explore data structures. Experiment with algorithms. Understand every step.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#modules" className="inline-flex items-center gap-2 rounded-2xl bg-neon-blue/15 px-5 py-3 text-sm font-semibold text-white ring-1 ring-inset ring-neon-blue/35 transition-all hover:-translate-y-0.5 hover:bg-neon-blue/20 hover:ring-neon-blue/50">
                Explore Modules <ArrowUpRight size={16} />
              </a>
              <Link to={continueTarget ? `${continueTarget.path}?lesson=${continueTarget.next.id}` : "/arrays"} className="control-button inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold text-slate-100">
                <Play size={15} className="text-neon-green" /> Continue Learning
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5"><Boxes size={13} className="text-neon-blue" /> {moduleStats.length} modules</span>
              <span className="inline-flex items-center gap-1.5"><StepForward size={13} className="text-neon-green" /> {totals.totalLessons} lessons</span>
              <span className="inline-flex items-center gap-1.5"><Code2 size={13} className="text-neon-orange" /> C++ · Python · Java</span>
            </div>
          </div>
          <div className="relative">
            <div className="pointer-events-none absolute -inset-3 rounded-[28px] bg-gradient-to-r from-neon-blue/10 via-transparent to-neon-green/10 blur-xl" />
            <LinearSearchHero />
            <p className="mt-2 text-center text-[10px] uppercase tracking-[0.2em] text-slate-500">Algorithms are visible before you enter a course</p>
          </div>
        </div>
      </section>

      {/* VISUALIZE LESSONS */}
      <section className="panel relative overflow-hidden rounded-3xl p-5 sm:p-6">
        <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-neon-blue/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-neon-green/10 blur-3xl" />
        <div className="relative">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-neon-green">Quick Visualize</p>
              <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">Jump straight into any lesson</h2>
              <p className="subtle-text mt-1.5 max-w-2xl text-sm leading-6">Search across all modules — fundamentals, algorithms, and problem-solving patterns — and open any lesson directly.</p>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-400">{searchItems.length} lessons</span>
          </div>

          <div ref={algoWrapRef} className="relative mt-5 max-w-2xl">
            <div className={`flex items-center gap-3 rounded-2xl border bg-dark-950/60 px-4 py-3 transition-colors ${algoOpen ? "border-neon-blue/40 shadow-[0_0_0_1px_rgba(56,189,248,0.15)]" : "border-white/10"}`}>
              <Search size={18} className={algoOpen ? "text-neon-blue" : "text-slate-500"} />
              <input
                value={algoQuery}
                onChange={(e) => { setAlgoQuery(e.target.value); setAlgoOpen(true); }}
                onFocus={() => setAlgoOpen(true)}
                placeholder="Search any lesson… (e.g. Binary Search, Two Pointers, BFS, Min Stack)"
                className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 outline-none"
                aria-label="Search all lessons"
              />
              {algoQuery && (
                <button type="button" onClick={() => { setAlgoQuery(""); setAlgoOpen(false); }} className="text-xs text-slate-400 hover:text-white">Clear</button>
              )}
            </div>

            {algoOpen && algoQuery.trim() && (
              <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-white/10 bg-dark-900/95 shadow-[0_24px_60px_rgba(5,8,22,0.7)] backdrop-blur-xl">
                {filteredAlgos.length > 0 ? (
                  <ul className="max-h-80 overflow-auto py-2">
                    {filteredAlgos.map((a) => (
                      <li key={`${a.path}-${a.id}`}>
                        <Link
                          to={`${a.path}?lesson=${a.id}`}
                          onClick={() => { setAlgoOpen(false); setAlgoQuery(""); }}
                          className="group flex items-center justify-between gap-3 px-4 py-2.5 transition-colors hover:bg-white/5"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-slate-100 group-hover:text-white">{a.title}</p>
                            <p className="truncate text-[11px] text-slate-500">{a.module} · {a.section.replace(/Section [A-E] — /g, "")}</p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${a.module === "Arrays" ? "border-neon-blue/30 bg-neon-blue/10 text-neon-blue" : a.module === "Linked Lists" ? "border-neon-green/30 bg-neon-green/10 text-neon-green" : a.module === "Stacks" ? "border-neon-orange/30 bg-neon-orange/10 text-neon-orange" : a.module === "Graphs" ? "border-neon-green/30 bg-neon-green/10 text-emerald-300" : a.module === "Trees" ? "border-neon-orange/30 bg-neon-orange/10 text-neon-orange" : "border-neon-blue/30 bg-neon-blue/10 text-cyan-300"}`}>{a.module}</span>
                            <ArrowRight size={14} className="text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-neon-blue" />
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="px-4 py-5 text-sm text-slate-400">
                    No matching lesson found. Try <span className="text-slate-200">Two Pointers</span>, <span className="text-slate-200">Binary Search</span>, <span className="text-slate-200">Min Stack</span>, or <span className="text-slate-200">BFS</span>.
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {["Two Pointers", "Binary Search", "Merge Sort", "Kadane's Algorithm", "Min Stack", "Breadth-First Search", "Dijkstra", "Inorder Traversal", "BST Deletion", "AVL Rotations", "Heap Sort", "Lowest Common Ancestor"].map((name) => (
              <button key={name} type="button" onClick={() => { setAlgoQuery(name); setAlgoOpen(true); }} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300 transition-colors hover:border-neon-blue/30 hover:text-white">
                {name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CONTINUE LEARNING */}
      <section className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.38fr)]">
        <div className="panel relative overflow-hidden rounded-3xl p-5 sm:p-6">
          <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-neon-blue/10 blur-3xl" />
          <div className="relative">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-neon-blue">Pick Up Where You Left Off</p>
            {continueTarget ? (
              <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${A[continueTarget.accent].border} ${A[continueTarget.accent].bg} ${A[continueTarget.accent].text}`}>{continueTarget.name}</span>
                    <span className="text-xs text-slate-400">{continueTarget.completedCount} of {continueTarget.lessons.length} lessons completed</span>
                  </div>
                  <h3 className="mt-2 truncate text-xl font-semibold text-white sm:text-2xl">Lesson {continueTarget.next.number}: {continueTarget.next.title}</h3>
                  <div className="mt-3 max-w-md">
                    <div className="flex items-center justify-between text-[11px] text-slate-400"><span>Progress</span><span className={A[continueTarget.accent].text}>{continueTarget.percent}%</span></div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/8"><div className={`h-full rounded-full bg-gradient-to-r ${A[continueTarget.accent].bar}`} style={{ width: `${continueTarget.percent}%` }} /></div>
                  </div>
                </div>
                <Link to={`${continueTarget.path}?lesson=${continueTarget.next.id}`} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-neon-blue/35 bg-neon-blue/10 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-neon-blue/15 hover:-translate-y-0.5">
                  Resume <ArrowRight size={16} />
                </Link>
              </div>
            ) : (
              <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-dashed border-white/12 bg-dark-950/30 p-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-neon-green/30 bg-neon-green/10 text-neon-green"><Play size={20} /></div>
                  <div>
                    <p className="text-lg font-semibold text-white">No previous lesson yet</p>
                    <p className="text-sm text-slate-400">Begin with Arrays and watch your first execution trace come alive.</p>
                  </div>
                </div>
                <Link to="/arrays" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-neon-green/35 bg-neon-green/10 px-5 py-3 text-sm font-semibold text-white hover:bg-neon-green/15">
                  Start Learning <ArrowRight size={16} />
                </Link>
              </div>
            )}
          </div>
        </div>
        <div className="panel-muted rounded-3xl p-5 flex flex-col justify-center">
          <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500">Lab snapshot</p>
          <p className="mt-2 text-sm leading-6 text-slate-300"><span className="text-neon-green font-semibold">{totals.lessonsCompleted}</span> of <span className="text-white font-semibold">{totals.totalLessons}</span> lessons completed across the playground.</p>
          <div className="mt-4 grid grid-cols-3 gap-1.5 sm:grid-cols-6">
            {moduleStats.map((m) => (
              <div key={m.key} className="rounded-lg border border-white/8 bg-white/[0.03] p-2 text-center">
                <div className={`text-[10px] font-semibold ${A[m.accent].text}`}>{m.percent}%</div>
                <div className="mt-1 h-1 rounded-full bg-white/10 overflow-hidden"><div className={`h-full bg-gradient-to-r ${A[m.accent].bar}`} style={{ width: `${m.percent}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODULE EXPLORER */}
      <section id="modules" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-neon-orange">Module Explorer</p>
            <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Choose Your Playground</h2>
          </div>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-400">{moduleStats.length} structures · {totals.totalLessons} lessons</span>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {moduleStats.map((m) => {
            const a = A[m.accent];
            return (
              <Link key={m.key} to={m.path} className={`group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-dark-850/70 to-dark-950/80 p-5 sm:p-6 ring-1 ring-transparent transition-all duration-300 hover:-translate-y-1 hover:border-white/20 ${a.ring}`}>
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" style={{ background: a.glow }} />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-60" />
                <div className="relative flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className={`flex h-10 w-10 items-center justify-center rounded-xl border font-mono text-sm font-bold ${a.border} ${a.bg} ${a.text}`}>{m.num}</span>
                    <div>
                      <h3 className="text-xl font-semibold text-white">{m.name}</h3>
                      <p className="text-xs text-slate-500">{m.lessons.length} lessons · {m.completedCount} completed</p>
                    </div>
                  </div>
                  <ArrowUpRight size={18} className="text-slate-500 transition-all group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <p className="subtle-text relative mt-3 text-sm leading-6">{m.desc}</p>
                <div className="relative">{m.visual}</div>
                <div className="relative mt-5">
                  <div className="flex items-center justify-between text-[11px] text-slate-400"><span>Completion</span><span className={a.text}>{m.percent}%</span></div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/8"><div className={`h-full rounded-full bg-gradient-to-r ${a.bar} transition-all duration-500`} style={{ width: `${m.percent}%` }} /></div>
                </div>
                <div className="relative mt-4 flex items-center justify-between border-t border-white/8 pt-3 text-xs">
                  <span className="text-slate-400">Next: <span className="text-slate-200">{m.next.title.length > 28 ? m.next.title.slice(0, 28) + "…" : m.next.title}</span></span>
                  <span className={`inline-flex items-center gap-1 font-medium ${a.text}`}>Enter <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" /></span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* INSIDE THE ALGORITHM LAB */}
      <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-dark-900/60 p-5 sm:p-7 lg:p-8">
        <div className="pointer-events-none absolute inset-0 opacity-50" style={{ backgroundImage: "radial-gradient(circle at 12% 20%, rgba(56,189,248,0.12), transparent 30%), radial-gradient(circle at 88% 70%, rgba(251,146,60,0.1), transparent 28%)" }} />
        <div className="relative">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-neon-green">Inside the Algorithm Lab</p>
              <h2 className="mt-2 text-3xl font-semibold text-white">See it. Trace it. Understand it.</h2>
            </div>
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {/* Visualize */}
            <div className="group panel-muted rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:border-neon-blue/25">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-neon-blue/30 bg-neon-blue/10 text-neon-blue"><Eye size={18} /></div>
                <h3 className="text-lg font-semibold text-white">Visualize</h3>
              </div>
              <p className="subtle-text mt-2 text-sm leading-6">See how data structures behave as elements move, connect, and transform.</p>
              <div className="mt-4 flex items-end gap-1.5 rounded-xl border border-white/8 bg-dark-950/50 p-3">
                {[30, 55, 40, 80, 50, 65].map((h, i) => (
                  <motion.div key={i} className={`w-full rounded-t ${i === 3 ? "bg-neon-blue/70" : "bg-white/15"}`} initial={{ height: 8 }} animate={{ height: h * 0.55 }} transition={{ duration: 1.2, delay: i * 0.08, repeat: Infinity, repeatType: "reverse", repeatDelay: 1.5 }} />
                ))}
              </div>
            </div>
            {/* Step Through */}
            <div className="group panel-muted rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:border-neon-green/25">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-neon-green/30 bg-neon-green/10 text-neon-green"><StepForward size={18} /></div>
                <h3 className="text-lg font-semibold text-white">Step Through</h3>
              </div>
              <p className="subtle-text mt-2 text-sm leading-6">Inspect every algorithm iteration with state, pointers, and control flow.</p>
              <div className="mt-4 space-y-1.5 rounded-xl border border-white/8 bg-dark-950/50 p-3">
                {["init: i = 0, j = 0", "compare arr[j] > arr[j+1]", "swap → state updated", "advance j"].map((line, i) => (
                  <div key={i} className={`flex items-center gap-2 rounded-md px-2 py-1 font-mono text-[10px] ${i === 1 ? "bg-neon-green/10 text-neon-green border border-neon-green/20" : "text-slate-400"}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${i === 1 ? "bg-neon-green" : i < 1 ? "bg-slate-600" : "bg-slate-700"}`} />{line}
                  </div>
                ))}
              </div>
            </div>
            {/* Understand */}
            <div className="group panel-muted rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:border-neon-orange/25">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-neon-orange/30 bg-neon-orange/10 text-neon-orange"><Code2 size={18} /></div>
                <h3 className="text-lg font-semibold text-white">Understand</h3>
              </div>
              <p className="subtle-text mt-2 text-sm leading-6">Connect execution with actual code across C++, Python, and Java.</p>
              <div className="mt-4 overflow-hidden rounded-xl border border-white/8 bg-dark-950/70 p-3 font-mono text-[10px] leading-5">
                <div className="text-slate-500"><span className="text-neon-orange">if</span> <span className="text-slate-300">(arr[j] &gt; arr[j+1])</span> {"{"}</div>
                <div className="pl-3 text-neon-green/90">swap(arr[j], arr[j+1]);</div>
                <div className="pl-3 text-neon-blue/80">swaps++;</div>
                <div className="text-slate-500">{"}"}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
