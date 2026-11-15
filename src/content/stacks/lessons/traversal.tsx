import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import type { VizStep } from '../../../lib/viz/types';
import { SectionHeading, PropertyChips } from '../../../components/lesson/LessonUI';

const buildSteps = (values: number[]): VizStep[] =>
  values.map((v, i) => ({
    nodes: values.map((val, idx) => ({ value: val, id: String(idx), state: idx === i ? 'active' : idx < i ? 'visited' : 'default' })),
    listType: 'singly' as const,
    message: `Visit element ${v} from TOP to BOTTOM`,
  }));

export const TraversalLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
    <LinkedListVizPlayer
      title="Stack Traversal"
      description="Walk through the stack from TOP to BOTTOM. See every element. Peek at the TOP without removing."
      note="Traversal visits each element from TOP down to the bottom element. No index arithmetic needed - follow the chain."
      accent="orange"
      buildSteps={buildSteps}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Traversal" title="Stack Traversal and Display" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { title: 'Start at TOP', body: 'CURRENT = TOP. First element visited is the most recently added.', tone: 'text-neon-orange' },
          { title: 'Follow next', body: 'CURRENT = CURRENT.next moves to the next element down.', tone: 'text-neon-green' },
          { title: 'Stop at bottom', body: 'When CURRENT becomes null, all elements have been visited.', tone: 'text-neon-blue' },
          { title: 'Peek', body: 'View TOP element without changing CURRENT or the stack.', tone: 'text-neon-blue' },
        ].map((item) => (
          <div key={item.title} className="panel-muted rounded-2xl p-4">
            <p className="text-sm font-semibold text-slate-300">{item.title}</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Traversal', value: 'O(n)', tone: 'blue' },
            { label: 'Peek', value: 'O(1)', tone: 'green' },
            { label: 'Random access', value: 'No', tone: 'orange' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Traversal in three languages" />
      <CodeTabs
        snippets={{ cpp: '// traversal', python: '# traversal', java: '// traversal' }}
        note="Traversal walks from TOP to bottom following next pointers. No index-based access."
      />
    </div>
  </AutoSlideDeck>
);
