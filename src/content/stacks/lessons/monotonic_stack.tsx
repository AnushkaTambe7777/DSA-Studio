import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';
import type { VizStep } from '../../../lib/viz/types';


const buildSteps = (): VizStep[] => [
  { nodes: [{ value: 10, id: '0', state: 'visited' as const }, { value: 20, id: '1', state: 'active' as const }], listType: 'singly' as const, message: 'Step' },
];

export const MonotonicStackLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
<LinkedListVizPlayer
        title="Monotonic Stack"
        description="A stack that maintains elements in a specific monotonic order (increasing or decreasing). Used to solve Next Greater/Smaller, Stock Span, and Daily Temperatures problems efficiently in a single pass."
        note="Monotonic decreasing stack: each new element pops all smaller elements. Monotonic increasing stack: each new element pops all larger elements. The stack invariant is maintained throughout."
        accent="blue"
      buildSteps={buildSteps}
      />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Monotonic" title="Monotonic Stack" />
      <p className="subtle-text mt-2 text-sm leading-7">
        A monotonic stack is a stack that maintains elements in a specific order — either strictly increasing or strictly decreasing. Elements are pushed and popped to maintain the invariant. Key applications: Next Greater Element, Next Smaller Element, Stock Span, and Daily Temperatures.
      </p>
      {[
        { title: 'Decreasing', body: 'Next Greater Element. Pop when new element > stack top.' },
        { title: 'Increasing', body: 'Next Smaller Element. Pop when new element < stack top.' },
        { title: 'One pass', body: 'O(n) time. Each element pushed/popped at most once.' },
      ].map((item) => (
        <div key={item.title} className="panel-muted rounded-2xl p-4">
          <p className="text-sm font-semibold text-slate-300">{item.title}</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
        </div>
      ))}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Order invariant', value: 'always maintained', tone: 'blue' },
            { label: 'Each element', value: 'pushed/popped once', tone: 'green' },
            { label: 'Single pass', value: 'O(n) time', tone: 'green' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Monotonic Stack in three languages" />
      <CodeTabs
        snippets={{ cpp: '// monotonic stack', python: '# monotonic stack', java: '// monotonic stack' }}
        title='Monotonic Stack'
        note='Maintain increasing or decreasing order. Pop when invariant violated.'
      />
    </div>
  </AutoSlideDeck>
);
