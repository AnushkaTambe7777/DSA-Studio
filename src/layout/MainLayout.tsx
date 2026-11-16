import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Dashboard' },
  { to: '/arrays', label: 'Arrays' },
  { to: '/linked-lists', label: 'Linked Lists' },
  { to: '/stacks', label: 'Stacks' },
  { to: '/queues', label: 'Queues' },
  { to: '/graphs', label: 'Graphs' },
  { to: '/trees', label: 'Trees' },
];

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isLessonView = ['/arrays', '/linked-lists', '/stacks', '/queues', '/graphs', '/trees'].some((p) => location.pathname.startsWith(p));

  return (
    <div
      className={`app-shell min-h-screen ${
        isLessonView ? '' : 'lg:grid lg:grid-cols-[280px_minmax(0,1fr)]'
      }`}
    >
      {!isLessonView && (
        <aside className="border-b border-white/8 p-4 lg:min-h-screen lg:border-b-0 lg:border-r lg:border-white/8 lg:p-6">
          <div className="panel glow-blue rounded-3xl p-5">
            <Link to="/" className="block group">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-neon-blue">DSA Studio</p>
              <h1 className="mt-3 text-2xl font-semibold leading-tight text-white">Algorithm Lab</h1>
              <p className="subtle-text mt-2 text-sm leading-6">
                Visualize structures, trace execution, and learn step by step.
              </p>
            </Link>

            <nav className="mt-6 space-y-1.5">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-neon-blue/12 text-neon-blue shadow-[inset_0_0_0_1px_rgba(56,189,248,0.28)]'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-neon-blue shadow-[0_0_8px_rgba(56,189,248,0.8)]" />}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>
        </aside>
      )}

      <main className="p-4 lg:p-8">
        <div className="mx-auto max-w-7xl">{children}</div>
      </main>
    </div>
  );
};

export default MainLayout;
