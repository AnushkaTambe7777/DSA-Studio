import React from 'react';
import { Link } from 'react-router-dom';

const topics = [
  {
    name: 'Arrays',
    path: '/arrays',
    desc: 'Contiguous storage, direct indexing, traversal, and updates.',
    accent: 'text-neon-blue',
    badge: 'Live',
    available: true,
  },
  {
    name: 'Linked Lists',
    path: '/linked-lists',
    desc: 'Node-based storage with pointer-style traversal and insertion flow.',
    accent: 'text-neon-green',
    badge: 'Preview',
    available: true,
  },
  {
    name: 'Stacks',
    path: '/stacks',
    desc: 'Push and pop operations with LIFO behavior.',
    accent: 'text-neon-orange',
    badge: 'Next',
    available: true,
  },
  {
    name: 'Queues',
    path: '/#',
    desc: 'FIFO flow for scheduling, buffering, and traversal.',
    accent: 'text-neon-blue',
    badge: 'Next',
    available: false,
  },
  {
    name: 'Searching',
    path: '/#',
    desc: 'Linear and binary search patterns with comparison tracing.',
    accent: 'text-neon-green',
    badge: 'Soon',
    available: false,
  },
  {
    name: 'Sorting',
    path: '/#',
    desc: 'Stepwise sorting visual breakdowns and swaps.',
    accent: 'text-neon-orange',
    badge: 'Soon',
    available: false,
  },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <section className="panel rounded-[28px] px-6 py-8 lg:px-8 lg:py-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-neon-green">Interactive Learning Dashboard</p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight text-white lg:text-5xl">
              Build intuition with a <span className="accent-text">dark neon algorithm lab</span>.
            </h2>
            <p className="subtle-text mt-4 max-w-2xl text-base leading-7">
              DSA Studio turns theory into motion with guided visuals, code views, and step-by-step controls.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 lg:min-w-[300px]">
            <div className="panel-muted glow-blue rounded-2xl p-4">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-glow">Topics</p>
              <p className="mt-3 text-2xl font-semibold text-white">6</p>
            </div>
            <div className="panel-muted glow-green rounded-2xl p-4">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-glow">Live</p>
              <p className="mt-3 text-2xl font-semibold text-white">2</p>
            </div>
            <div className="panel-muted glow-orange rounded-2xl p-4">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-glow">Style</p>
              <p className="mt-3 text-2xl font-semibold text-white">Neon</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-semibold text-white">Core Topics</h3>
              <p className="subtle-text mt-1 text-sm">Start with interactive data structure pages, then expand into algorithms.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {topics.map((topic) => {
              const cardClassName = `topic-card panel rounded-3xl p-6 ${topic.available ? '' : 'opacity-80'}`;

              if (topic.available) {
                return (
                  <Link key={topic.name} to={topic.path} className={cardClassName}>
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-semibold uppercase tracking-[0.28em] ${topic.accent}`}>{topic.badge}</span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">Open</span>
                    </div>
                    <h4 className="mt-5 text-2xl font-semibold text-white">{topic.name}</h4>
                    <p className="subtle-text mt-3 text-sm leading-6">{topic.desc}</p>
                  </Link>
                );
              }

              return (
                <div key={topic.name} className={cardClassName}>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-semibold uppercase tracking-[0.28em] ${topic.accent}`}>{topic.badge}</span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-400">Locked</span>
                  </div>
                  <h4 className="mt-5 text-2xl font-semibold text-white">{topic.name}</h4>
                  <p className="subtle-text mt-3 text-sm leading-6">{topic.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        <aside className="panel rounded-3xl p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neon-orange">Build Focus</p>
          <h3 className="mt-3 text-2xl font-semibold text-white">MVP Direction</h3>
          <ul className="subtle-text mt-5 space-y-4 text-sm leading-6">
            <li>Dark developer-style shell with distinct neon accents.</li>
            <li>Interactive array walkthrough as the first polished visual.</li>
            <li>Reusable UI surfaces for additional data structures.</li>
          </ul>

          <div className="panel-muted mt-6 rounded-2xl p-4">
            <p className="text-xs uppercase tracking-[0.25em] text-neon-blue">Recommended Start</p>
            <p className="mt-2 text-sm text-white">Open Arrays to test the current visualization flow and language switcher.</p>
          </div>
        </aside>
      </section>
    </div>
  );
};

export default Dashboard;
