import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';
import type { VizStep } from '../../../lib/viz/types';


const buildSteps = (): VizStep[] => [
  { nodes: [{ value: 10, id: '0', state: 'visited' as const }, { value: 20, id: '1', state: 'active' as const }], listType: 'singly' as const, message: 'Step' },
];

export const MinStackLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
<LinkedListVizPlayer
        title="Min Stack"
        description="A stack that supports push, pop, top, and retrieving the minimum element in O(1) time. Each element in the main stack has a corresponding minimum tracker."
        note="Push: push value onto main stack and min(stack, newValue) onto min-stack. Pop: pop from both. Top: return top of main stack. GetMin: return top of min-stack."
        accent="blue"
      buildSteps={buildSteps}
      />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Min Stack" title="Min Stack" />
      <p className="subtle-text mt-2 text-sm leading-7">
        Design a stack that supports push, pop, top, and getMin() — all in O(1) time. Use a secondary min-stack to track running minimums.
      </p>
      {[
        { title: 'Push 0, getMin→0', body: 'Initial setup' },
        { title: 'Push -1, getMin→-1', body: 'New minimum tracked' },
        { title: 'Push 2, getMin→-1', body: 'Existing minimum preserved' },
        { title: 'Pop, getMin→-1', body: 'Return to previous minimum' },
      ].map((item) => (
        <div key={item.title} className="panel-muted rounded-2xl p-4">
          <p className="text-sm font-semibold text-slate-300">{item.title}</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
        </div>
      ))}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Auxiliary stack', value: 'tracks minimums', tone: 'blue' },
            { label: 'O(1) getMin', value: 'always constant', tone: 'green' },
            { label: 'Push/pop sync', value: 'both stacks updated', tone: 'orange' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Min Stack in three languages" />
      <CodeTabs
        snippets={{ cpp: '// min stack', python: '# min stack', java: '// min stack' }}
        title='Min Stack'
        note='Use a secondary min-stack. Each push stores min(current, newValue).'
      />
    </div>
  </AutoSlideDeck>
);
