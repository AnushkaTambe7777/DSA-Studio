import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';
import type { VizStep } from '../../../lib/viz/types';


const buildSteps = (): VizStep[] => [
  { nodes: [{ value: 10, id: '0', state: 'visited' as const }, { value: 20, id: '1', state: 'active' as const }], listType: 'singly' as const, message: 'Step' },
];

export const PostfixEvaluationLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
<LinkedListVizPlayer
        title="Postfix Expression Evaluation"
        description="Evaluate a postfix (RPN) expression. Operands push onto the stack. When an operator arrives, pop two operands, apply the operator, and push the result."
        note="Process left-to-right. For each token: if operand, push. If operator, pop two, compute, push result. Final result is the last value on stack."
        accent="green"
      buildSteps={buildSteps}
      />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Evaluation" title="Postfix Expression Evaluation" />
      <p className="subtle-text mt-2 text-sm leading-7">
        Postfix (Reverse Polish Notation) places operators after their operands. The stack evaluates the expression in a single pass.
      </p>
      {[
        { title: '2 3 +', body: '2 + 3 = 5' },
        { title: '2 3 4 * +', body: '2 + (3 * 4) = 14' },
        { title: '5 1 2 + 4 * + 3 -', body: '5 + ((1 + 2) * 4) - 3 = 14' },
      ].map((item) => (
        <div key={item.title} className="panel-muted rounded-2xl p-4">
          <p className="text-sm font-semibold text-slate-300">{item.title}</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
        </div>
      ))}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Single pass', value: 'One pass only', tone: 'green' },
            { label: 'No backtracking', value: 'True RPN needs no precedence', tone: 'blue' },
            { label: 'Result on TOP', value: 'Final value left on stack', tone: 'blue' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Postfix evaluation in three languages" />
      <CodeTabs
        snippets={{ cpp: '// postfix eval', python: '# postfix eval', java: '// postfix eval' }}
        title='Postfix Evaluation'
        note='Operands push. Operator pops two, computes, pushes result.'
      />
    </div>
  </AutoSlideDeck>
);
