import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import StackVizPlayer from '../../../components/viz/StackVizPlayer';
import { buildIntroSteps } from '../../../lib/viz/stacks';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading, PropertyChips } from '../../../components/lesson/LessonUI';


export const StackTypesLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Traits', 'Code']}>
<StackVizPlayer
        title="Stack Implementations"
        description="Compare array-based and linked-list-based stacks. Dynamic vs fixed capacity."
        note="Array stacks have fixed capacity (or need resize). Linked stacks grow dynamically. Both support the same core operations."
        accent="blue"
        inputKind="array"
        initialInput="10, 20, 30"
        inputLabel="Values"
        buildSteps={buildIntroSteps}
      />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Types" title="Types and Implementations" />
      {[
        { title: 'Array-Based', body: 'Fixed-size array with TOP index. Push may trigger resize. Access is O(1).', tone: 'text-neon-blue' },
        { title: 'Linked-List-Based', body: 'Dynamic nodes via next pointers. No fixed capacity. Each push allocates a node.', tone: 'text-neon-green' },
        { title: 'Static Stack', body: 'Pre-allocated maximum size. Used when maximum elements are known.' },
        { title: 'Dynamic Stack', body: 'Grows/shrinks as needed. More flexible but has allocation overhead.' },
      ].map((item) => (
        <div key={item.title} className="panel-muted rounded-2xl p-4">
          <p className="text-sm font-semibold text-slate-300">{item.title}</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
        </div>
      ))}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Array', value: 'fixed capacity', tone: 'blue' },
            { label: 'Linked List', value: 'dynamic', tone: 'green' },
            { label: 'Resize', value: 'O(1) amortized', tone: 'blue' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Implementation comparison" />
      <CodeTabs
        snippets={{ cpp: '// stack', python: '# stack', java: '// stack' }}
        note="Array: fixed size with TOP index. Linked List: dynamic nodes via next pointers. Both support push/pop/peek."
      />
    </div>
  </AutoSlideDeck>
);
