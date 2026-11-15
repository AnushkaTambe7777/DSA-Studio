import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading, PropertyChips } from '../../../components/lesson/LessonUI';
import type { VizStep } from '../../../lib/viz/types';


const buildSteps = (): VizStep[] => [
  { nodes: [{ value: 10, id: '0', state: 'visited' as const }, { value: 20, id: '1', state: 'active' as const }], listType: 'singly' as const, message: 'Step' },
];

export const ImplementLinkedListLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
<LinkedListVizPlayer
        title="Linked List-Based Stack"
        description="Dynamic stack using linked list nodes. No fixed capacity. Each push creates a new node."
        note="Every push allocates a new node that becomes the new TOP. Pop removes the TOP node and returns its memory to the system."
        accent="green"
      buildSteps={buildSteps}
      />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Implementation" title="Implementing Stack Using Linked Lists" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { title: 'Dynamic Size', body: 'No fixed capacity. Grows/shrinks with each push/pop.', tone: 'text-neon-green' },
          { title: 'No Overflow', body: 'Push always succeeds (limited only by memory).', tone: 'green' },
          { title: 'Underflow', body: 'Pop from empty removes nothing and reports empty.', tone: 'orange' },
          { title: 'Node Overhead', body: 'Each element requires extra memory for the next pointer.', tone: 'orange' },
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
            { label: 'Push', value: 'O(1)', tone: 'green' },
            { label: 'Pop', value: 'O(1)', tone: 'green' },
            { label: 'No overflow', value: 'Yes', tone: 'green' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Linked list stack in three languages" />
      <CodeTabs
        snippets={{ cpp: '// linked list stack', python: '# node-based stack', java: '// node-based stack' }}
        title='Linked List Stack'
        note='Dynamic size. Each push creates a new node. No capacity limit.'
      />
    </div>
  </AutoSlideDeck>
);
