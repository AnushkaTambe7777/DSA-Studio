import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';
import type { VizStep } from '../../../lib/viz/types';


const buildSteps = (): VizStep[] => [
  { nodes: [{ value: 10, id: '0', state: 'visited' as const }, { value: 20, id: '1', state: 'active' as const }], listType: 'singly' as const, message: 'Step' },
];

export const ReverseStringLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
<LinkedListVizPlayer
        title="Reverse a String Using Stack"
        description="Reverse any string using stack push/pop. Demonstrates LIFO behavior for character rearrangement."
        note="Push all characters onto stack. Then pop each one — they come out in reverse order."
        accent="green"
      buildSteps={buildSteps}
      />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Reverse" title="Reverse a String Using Stack" />
      <p className="subtle-text mt-2 text-sm leading-7">
        Because a stack is LIFO (Last In, First Out), pushing each character and then popping them all produces the characters in reverse order.
      </p>
      {[
        { title: 'hello', body: 'olleh' },
        { title: 'abc', body: 'cba' },
        { title: 'abcd', body: 'dcba' },
      ].map((item) => (
        <div key={item.title} className="panel-muted rounded-2xl p-4">
          <p className="text-sm font-semibold text-slate-300">{item.title}</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
        </div>
      ))}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Push all', value: 'O(n)', tone: 'blue' },
            { label: 'Pop all', value: 'O(n)', tone: 'blue' },
            { label: 'LIFO', value: 'reverses order', tone: 'green' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Reverse string in three languages" />
      <CodeTabs
        snippets={{ cpp: '// reverse string', python: '# reverse string', java: '// reverse string' }}
        title='Reverse String'
        note='Push each char. Then pop each char to get reversed order.'
      />
    </div>
  </AutoSlideDeck>
);
