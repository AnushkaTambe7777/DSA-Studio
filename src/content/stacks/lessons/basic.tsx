import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';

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

export const BasicOperationsLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Costs', 'Code']}>
<LinkedListVizPlayer
        title="Stack Operations"
        description="Watch push and pop operations execute step by step. See TOP move and size change."
        note="Push adds to TOP; Pop removes from TOP. Overflow when full, underflow when empty."
        accent="green"
        initialValue={25}
        initialPosition={1}
        buildSteps={( _values, options) => [{ nodes: [{ id: 'n0', value: options.value, address: '0x1000', state: 'active', pointers: [] }], listType: 'singly' as const, message: 'Push operation visualization' }]}
      />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Operations" title="Basic Stack Operations" />
      {opsCards([
        { title: 'Push', body: 'Add element to TOP. TOP advances. Size increases.', tone: 'text-neon-green' },
        { title: 'Pop', body: 'Remove from TOP. TOP retreats. Size decreases.', tone: 'text-neon-green' },
        { title: 'Peek/Top', body: 'View TOP element without removing.', tone: 'text-neon-blue' },
        { title: 'isEmpty', body: 'Check if TOP = -1 (empty) or TOP >= 0 (has elements).' },
        { title: 'isFull', body: 'Check if TOP = capacity - 1.', tone: 'orange' },
      ])}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Push', value: 'O(1)', tone: 'green' },
            { label: 'Pop', value: 'O(1)', tone: 'green' },
            { label: 'Peek', value: 'O(1)', tone: 'blue' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Stack operations in three languages" />
      <CodeTabs
        snippets={{ cpp: '// push/pop', python: '# push/pop', java: '// push/pop' }}
        note="Push adds to TOP in O(1). Pop removes from TOP in O(1). Both are constant-time operations."
      />
    </div>
  </AutoSlideDeck>
);
