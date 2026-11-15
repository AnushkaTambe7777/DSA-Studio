import React from 'react';

const LinkedListPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <section className="panel rounded-[28px] p-6 lg:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.32em] text-neon-green">Data Structure</p>
        <h2 className="mt-3 text-4xl font-semibold text-white">Linked Lists</h2>
        <p className="subtle-text mt-3 max-w-3xl text-base leading-7">
          Linked lists are made of nodes connected by references. This page is staged for the next visualization pass and now matches the upgraded neon UI.
        </p>
      </section>

      <section className="panel rounded-3xl p-6 lg:p-8">
        <div className="flex flex-wrap items-center gap-4">
          {['Head', 'Node A', 'Node B', 'Null'].map((label, index) => (
            <React.Fragment key={label}>
              <div className="glow-green rounded-2xl border border-neon-green/20 bg-neon-green/8 px-5 py-4 text-white">
                {label}
              </div>
              {index < 3 ? <span className="text-2xl text-neon-orange">→</span> : null}
            </React.Fragment>
          ))}
        </div>

        <div className="panel-muted mt-6 rounded-2xl p-5">
          <p className="text-sm text-white">Visualization placeholder</p>
          <p className="subtle-text mt-2 text-sm leading-6">
            Next step: animate traversal, insertion, and deletion across linked nodes using the same UI system as the array visualizer.
          </p>
        </div>
      </section>
    </div>
  );
};

export default LinkedListPage;
