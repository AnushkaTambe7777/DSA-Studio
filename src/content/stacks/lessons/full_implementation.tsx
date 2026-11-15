import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading, PropertyChips } from '../../../components/lesson/LessonUI';

export const FullImplementationLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
<LinkedListVizPlayer
        title="Complete Stack Implementation"
        description="Full stack structure with all operations. See push, pop, peek, and size in one view."
        note="This implementation shows both array-based and linked-list-based approaches side by side."
        accent="green"
        initialValue={25}
        initialPosition={1}
        buildSteps={( _values, options) => [{ nodes: [{ id: 'arr', value: 'Array Stack', address: '0x1000', state: 'active', pointers: ['TOP'] }], listType: 'singly' as const, message: 'Array stack visualization' }, { nodes: [{ id: 'new', value: options.value, address: '0x' + (0x1000 + 4).toString(16).toUpperCase(), state: 'active', pointers: ['NEW'] }], listType: 'singly' as const, message: 'Push onto array stack. TOP advances.' }]}
      />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Implementation" title="Complete Stack Implementation" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { title: 'Array-Based', body: 'Fixed capacity with TOP index. Operations O(1).', tone: 'text-neon-orange' },
          { title: 'Linked-List-Based', body: 'Dynamic size. Each push allocates a node. No overflow.', tone: 'text-neon-green' },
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
            { label: 'Peek', value: 'O(1)', tone: 'blue' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Full stack implementations" />
<CodeTabs
        snippets={{ cpp: '// both implementations', python: '# both approaches', java: '// both approaches' }}
        title='Full Implementation'
        note='Array: fixed capacity with TOP index. Linked: dynamic nodes via next pointers.'
      />
    </div>
  </AutoSlideDeck>
);
