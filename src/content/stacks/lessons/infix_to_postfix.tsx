import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';
import type { VizStep } from '../../../lib/viz/types';


const buildSteps = (): VizStep[] => [
  { nodes: [{ value: 10, id: '0', state: 'visited' as const }, { value: 20, id: '1', state: 'active' as const }], listType: 'singly' as const, message: 'Step' },
];

export const InfixToPostfixLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
<LinkedListVizPlayer
        title="Infix to Postfix Conversion"
        description="Convert an infix expression (A + B) to postfix (A B +). The operator stack holds operators until their precedence is satisfied."
        note="Scan left-to-right. Push operands to output. For operators: pop higher-precedence operators to output, then push current operator."
        accent="orange"
      buildSteps={buildSteps}
      />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Conversion" title="Infix to Postfix" />
      <p className="subtle-text mt-2 text-sm leading-7">
        Infix notation (A + B) places operators between operands. Postfix (A B +) places operators after their operands.
        The stack enables correct precedence handling without parentheses.
      </p>
      {[
        { title: 'A + B', body: 'Output: A B +' },
        { title: 'A * B + C', body: 'Output: A B C * +' },
        { title: 'A + B * C', body: 'Output: A B C * + (multiply first per precedence)' },
      ].map((item) => (
        <div key={item.title} className="panel-muted rounded-2xl p-4">
          <p className="text-sm font-semibold text-slate-300">{item.title}</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
        </div>
      ))}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Precedence', value: 'defines order', tone: 'blue' },
            { label: 'Output growth', value: 'one token per step', tone: 'green' },
            { label: 'Stack', value: 'holds pending operators', tone: 'orange' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Infix to Postfix in three languages" />
      <CodeTabs
        snippets={{ cpp: '// infix to postfix', python: '# infix to postfix', java: '// infix to postfix' }}
        title='Infix to Postfix'
        note='Scan left-to-right. Push operands. For operators, pop higher-precedence operators first, then push current.'
      />
    </div>
  </AutoSlideDeck>
);
