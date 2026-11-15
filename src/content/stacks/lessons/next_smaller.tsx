import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';
import type { VizStep } from '../../../lib/viz/types';


const buildSteps = (): VizStep[] => [
  { nodes: [{ value: 10, id: '0', state: 'visited' as const }, { value: 20, id: '1', state: 'active' as const }], listType: 'singly' as const, message: 'Step' },
];

export const NextSmallerLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
<LinkedListVizPlayer
        title="Next Smaller Element"
        description="For each element in the array, find the first smaller element to its right using a monotonic increasing stack."
        note="Maintain a stack of indices with increasing values. When a smaller element arrives, it resolves all larger elements in the stack."
        accent="orange"
      buildSteps={buildSteps}
      />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Next Smaller" title="Next Smaller Element" />
      <p className="subtle-text mt-2 text-sm leading-7">
        For each position i, the Next Smaller Element is the first element to the right that is strictly smaller than array[i]. If none exists, the result is -1.
      </p>
      {[
        { title: 'Array: [5, 2, 8, 3, 6]', body: 'Result: [-1, -1, 3, -1, -1]' },
        { title: 'Explain', body: 'i=0: 5 → no smaller to right → -1. i=1: 2 → none smaller → -1. i=2: 8 → 3 is smaller. i=3: 3 → none smaller → -1. i=4: 6 → none smaller → -1.' },
      ].map((item) => (
        <div key={item.title} className="panel-muted rounded-2xl p-4">
          <p className="text-sm font-semibold text-slate-300">{item.title}</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
        </div>
      ))}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Monotonic stack', value: 'increasing', tone: 'orange' },
            { label: 'One pass', value: 'O(n)', tone: 'green' },
            { label: 'Each element', value: 'processed once', tone: 'green' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Next Smaller in three languages" />
      <CodeTabs
        snippets={{ cpp: '// next smaller', python: '# next smaller', java: '// next smaller' }}
        title='Next Smaller Element'
        note='Use a monotonic increasing stack. Resolve elements when a smaller value arrives.'
      />
    </div>
  </AutoSlideDeck>
);
