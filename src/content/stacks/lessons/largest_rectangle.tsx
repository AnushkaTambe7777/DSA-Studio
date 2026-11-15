import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';
import type { VizStep } from '../../../lib/viz/types';


const buildSteps = (): VizStep[] => [
  { nodes: [{ value: 10, id: '0', state: 'visited' as const }, { value: 20, id: '1', state: 'active' as const }], listType: 'singly' as const, message: 'Step' },
];

export const LargestRectangleLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
<LinkedListVizPlayer
        title="Largest Rectangle in Histogram"
        description="Given an array of bar heights, find the largest rectangle that can be formed within the histogram. Use a monotonic increasing stack."
        note="For each bar, pop bars from the stack that are taller than the current bar. The popped bar's rectangle height is its height, and width extends from the new stack top to the current index."
        accent="orange"
      buildSteps={buildSteps}
      />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Largest Rectangle" title="Largest Rectangle in Histogram" />
      <p className="subtle-text mt-2 text-sm leading-7">
        Given an array of bar heights, find the area of the largest rectangle that can be formed within the histogram. The rectangle can only be built from contiguous bars, and its height is limited by the shortest bar in the chosen range.
      </p>
      {[
        { title: '[2, 1, 5, 6, 2, 3]', body: 'Largest area: 10 (bars 5 and 6, each height 5, width 2)' },
        { title: 'Explain', body: 'The algorithm uses a monotonic increasing stack. When a shorter bar arrives, it calculates rectangles for all taller bars previously stored. The key insight: each bar can extend left until a shorter bar is encountered.' },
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
            { label: 'Each bar processed', value: 'once O(n)', tone: 'green' },
            { label: 'Area calculation', value: 'height × width', tone: 'blue' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Largest Rectangle in three languages" />
      <CodeTabs
        snippets={{ cpp: '// largest rectangle', python: '# largest rectangle', java: '// largest rectangle' }}
        title='Largest Rectangle'
        note='Use a monotonic increasing stack. Pop taller bars and calculate their maximal rectangles.'
      />
    </div>
  </AutoSlideDeck>
);
