import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading, PropertyChips } from '../../../components/lesson/LessonUI';

export const StackStructureLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
<LinkedListVizPlayer
        title="Stack Structure"
        description="Array-based stack with TOP index. Visualize how push/pop changes the stack state."
        accent="orange"
        buildSteps={(values, _options) => [{ nodes: [{ id: 'n0', value: values[0], address: '0x1000', state: 'active', pointers: ['TOP'] }], listType: 'singly' as const, message: 'Traversal visualization' }]}
      />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Memory" title="Stack Structure and Memory Representation" />
      <p className="subtle-text mt-2 text-sm leading-7">
        In an <strong className="text-white">array-based stack</strong>, elements occupy contiguous memory slots.
        <code className="text-neon-green">TOP</code> is an index pointing to the topmost element.
        <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
          <li><code className="font-mono text-[10px] text-slate-200">TOP = -1</code>: stack is empty</li>
          <li><code className="font-mono text-[10px] text-slate-200">TOP = 0</code>: one element at index 0</li>
          <li><code className="font-mono text-[10px] text-slate-200">TOP = n-1</code>: n elements stored</li>
        </ul>
      </p>
      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { title: 'Overflow', body: 'Push when TOP = capacity - 1. New element cannot be added.', tone: 'orange' },
          { title: 'Underflow', body: 'Pop when TOP = -1. No element to remove.', tone: 'orange' },
          { title: 'Size', body: 'Number of elements = TOP + 1.', tone: 'blue' },
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border border-white/8 bg-white/[0.03] p-3">
            <p className="text-[9px] uppercase tracking-[0.18em] text-slate-500">{item.title}</p>
            <p className="mt-1 font-mono text-xs text-slate-200">{item.body}</p>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'TOP', value: 'index of topmost element', tone: 'green' },
            { label: 'Capacity', value: 'max elements', tone: 'orange' },
            { label: 'Size', value: 'current count', tone: 'blue' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Array-based stack in three languages" />
      <CodeTabs
        snippets={{ cpp: '// stack structure', python: '# stack structure', java: '// stack structure' }}
        note="Fixed-size array with TOP index. C++/Python/Java implementations share the same structural pattern."
      />
    </div>
  </AutoSlideDeck>
);
