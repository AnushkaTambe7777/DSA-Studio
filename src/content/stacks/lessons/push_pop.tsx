import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading, PropertyChips } from '../../../components/lesson/LessonUI';

const opsCards = (items: { title: string; body: string; tone?: string }[]) => (
  <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((item) => (
      <div key={item.title} className="panel-muted rounded-2xl p-4">
        <p className={`text-sm font-semibold ${item.tone ?? 'text-slate-300'}`}>{item.title}</p>
        <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
      </div>
    ))}
  </div>
);

export const PushPopLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
<LinkedListVizPlayer
        title="Push and Pop — Detailed Execution"
        description="Step-by-step visualization of push and pop. See TOP move, size change, and overflow/underflow conditions."
        note="Each step shows the exact state: elements, TOP position, size, and operation message."
        accent="blue"
        initialValue={25}
        initialPosition={1}
        buildSteps={(_values, options) => [{ nodes: [{ id: 'n0', value: options.value, address: '0x1000', state: 'active', pointers: ['TOP'] }], listType: 'singly' as const, message: 'Push: add element at TOP. Pop: remove element from TOP.' }]}
      />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Push/Pop" title="Push and Pop — Detailed Execution" />
      {opsCards([
        { title: 'Push', body: 'Add element to TOP. TOP advances one position. Size increases by 1.', tone: 'text-neon-green' },
        { title: 'Pop', body: 'Remove from TOP. TOP retreats one position. Size decreases by 1.', tone: 'text-neon-green' },
        { title: 'Overflow', body: 'Push when stack is full (TOP = capacity - 1). Operation blocked.', tone: 'orange' },
        { title: 'Underflow', body: 'Pop when stack is empty (TOP = -1). Operation blocked.', tone: 'orange' },
      ])}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Push', value: 'O(1)', tone: 'green' },
            { label: 'Pop', value: 'O(1)', tone: 'green' },
            { label: 'Overflow', value: 'blocked', tone: 'orange' },
            { label: 'Underflow', value: 'blocked', tone: 'orange' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Push and Pop implementations" />
      <CodeTabs
        snippets={{ cpp: '// push/pop', python: '# push/pop', java: '// push/pop' }}
        title='Push/Pop'
        note='Both operations are constant-time. TOP updates after each operation.'
      />
    </div>
  </AutoSlideDeck>
);
