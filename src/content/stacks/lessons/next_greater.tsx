import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';
import type { VizStep } from '../../../lib/viz/types';


const buildSteps = (): VizStep[] => [
  { nodes: [{ value: 10, id: '0', state: 'visited' as const }, { value: 20, id: '1', state: 'active' as const }], listType: 'singly' as const, message: 'Step' },
];

export const NextGreaterLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
<LinkedListVizPlayer
        title="Next Greater Element"
        description="For each element in the array, find the first greater element to its right using a monotonic decreasing stack."
        note="Maintain a stack of indices with decreasing values. When a larger element arrives, it resolves all smaller elements in the stack."
        accent="blue"
      buildSteps={buildSteps}
      />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Next Greater" title="Next Greater Element" />
      <p className="subtle-text mt-2 text-sm leading-7">
        For each position i, the Next Greater Element is the first element to the right that is strictly greater than array[i]. If none exists, the result is -1.
      </p>
      {[
        { title: 'Array: [2, 5, 9, 4, 7]', body: 'Result: [-1, 9, -1, 7, -1]' },
        { title: 'Explain', body: 'i=0: 2 → no greater to right → -1. i=1: 5 → 9 is greater. i=2: 9 → none → -1. i=3: 4 → 7 is greater. i=4: 7 → none → -1.' },
      ].map((item) => (
        <div key={item.title} className="panel-muted rounded-2xl p-4">
          <p className="text-sm font-semibold text-slate-300">{item.title}</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
        </div>
      ))}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Monotonic stack', value: 'decreasing', tone: 'blue' },
            { label: 'One pass', value: 'O(n)', tone: 'green' },
            { label: 'Each element', value: 'processed once', tone: 'green' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Next Greater in three languages" />
      <CodeTabs
        snippets={{ cpp: '// next greater', python: '# next greater', java: '// next greater' }}
        title='Next Greater Element'
        note='Use a monotonic decreasing stack. Resolve elements when a larger value arrives.'
      />
    </div>
  </AutoSlideDeck>
);
