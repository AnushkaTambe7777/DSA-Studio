import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';
import type { VizStep } from '../../../lib/viz/types';


const buildSteps = (): VizStep[] => [
  { nodes: [{ value: 10, id: '0', state: 'visited' as const }, { value: 20, id: '1', state: 'active' as const }], listType: 'singly' as const, message: 'Step' },
];

export const InfixToPrefixLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
<LinkedListVizPlayer
        title="Infix to Prefix Conversion"
        description="Convert an infix expression to prefix (Polish notation). The operator stack holds operators while operands are gathered from right to left."
        note="Reverse the expression, then process as infix-to-postfix but push operators to output and operands to stack. Reverse the final output."
        accent="orange"
      buildSteps={buildSteps}
      />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Conversion" title="Infix to Prefix" />
      <p className="subtle-text mt-2 text-sm leading-7">
        Prefix (Polish notation) places the operator before its operands ( + A B). This differs from infix (A + B) and postfix (A B +).
        The stack-based conversion reverses the expression and processes right-to-left.
      </p>
      {[
        { title: 'A + B', body: 'Prefix: + A B' },
        { title: 'A * B + C', body: 'Prefix: + * A B C' },
        { title: 'A + B + C', body: 'Prefix: + + A B C' },
      ].map((item) => (
        <div key={item.title} className="panel-muted rounded-2xl p-4">
          <p className="text-sm font-semibold text-slate-300">{item.title}</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
        </div>
      ))}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Right-to-left', value: 'Scan reversed expression', tone: 'orange' },
            { label: 'Output reversal', value: 'Final output reversed', tone: 'green' },
            { label: 'Stack', value: 'holds operators during processing', tone: 'orange' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Infix to Prefix in three languages" />
      <CodeTabs
        snippets={{ cpp: '// infix to prefix', python: '# infix to prefix', java: '// infix to prefix' }}
        title='Infix to Prefix'
        note='Reverse expression, scan right-to-left, use stack for operators.'
      />
    </div>
  </AutoSlideDeck>
);
