import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Dashboard' },
  { to: '/arrays', label: 'Arrays' },
  { to: '/linked-lists', label: 'Linked Lists' },
  { to: '/stacks', label: 'Stacks' },
];

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isLessonView = location.pathname.startsWith('/arrays');

  return (
    <div
      className={`app-shell min-h-screen ${
        isLessonView ? '' : 'lg:grid lg:grid-cols-[280px_minmax(0,1fr)]'
      }`}
    >
      {!isLessonView && (
        <aside className="border-b border-white/8 p-4 lg:min-h-screen lg:border-b-0 lg:border-r lg:border-white/8 lg:p-6">
          <div className="panel glow-blue rounded-3xl p-5">
            <Link to="/" className="block">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-neon-blue">DSA Studio</p>
              <h1 className="mt-3 text-3xl font-semibold text-white">Visualize logic like a dev tool.</h1>
              <p className="subtle-text mt-3 text-sm leading-6">
                Learn structures and algorithms through neon visuals, step controls, and readable code.
              </p>
            </Link>

            <nav className="mt-6 space-y-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `block rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-neon-blue/12 text-neon-blue ring-1 ring-inset ring-neon-blue/30'
                        : 'text-slate-300 hover:bg-white/4 hover:text-white'
                    }`
                  }
                >
                  {item.label}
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
