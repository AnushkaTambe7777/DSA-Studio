import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading, PropertyChips } from '../../../components/lesson/LessonUI';

export const ImplementArraysLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
<LinkedListVizPlayer
        title="Array-Based Stack"
        description="Fixed-capacity stack using a plain array with a TOP index. Visualize push/pop with overflow detection."
        note="Capacity is set at initialization. Push beyond capacity triggers overflow. Pop from empty triggers underflow."
        accent="orange"
        initialValue={25}
        initialPosition={1}
        buildSteps={(_values, options) => [{ nodes: [{ id: 'n0', value: options.value, address: '0x1000', state: 'active', pointers: ['TOP'] }], listType: 'singly' as const, message: 'Array-based stack: push/pop uses TOP index.' }]}
      />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Implementation" title="Implementing Stack Using Arrays" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { title: 'Fixed Capacity', body: 'Array size is set at initialization. No dynamic resizing.', tone: 'text-neon-orange' },
          { title: 'TOP Index', body: 'Points to the topmost element. -1 means empty.', tone: 'text-neon-blue' },
          { title: 'Overflow', body: 'Push when TOP = capacity - 1. New element rejected.', tone: 'orange' },
          { title: 'Underflow', body: 'Pop when stack is empty. Operation rejected.', tone: 'orange' },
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
            { label: 'Overflow', value: 'rejected', tone: 'orange' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Array-based stack in three languages" />
      <CodeTabs
        snippets={{ cpp: '// fixed array stack', python: '# fixed size stack', java: '// fixed capacity stack' }}
        title='Array Stack'
        note='C++/Python/Java: same TOP-index pattern. Fixed capacity unless resized.'
      />
    </div>
  </AutoSlideDeck>
);
