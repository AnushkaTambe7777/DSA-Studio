import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';
import type { VizStep } from '../../../lib/viz/types';


const buildSteps = (): VizStep[] => [
  { nodes: [{ value: 10, id: '0', state: 'visited' as const }, { value: 20, id: '1', state: 'active' as const }], listType: 'singly' as const, message: 'Step' },
];

export const PrefixEvaluationLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
<LinkedListVizPlayer
        title="Prefix Expression Evaluation"
        description="Evaluate a prefix expression (Polish notation). Right-to-left scan. Push operands. When operator arrives, pop two operands, apply, and push result."
        note="Scan right-to-left. Operands push. Operator pops two, computes, pushes result. Final result on stack."
        accent="orange"
      buildSteps={buildSteps}
      />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Evaluation" title="Prefix Expression Evaluation" />
      <p className="subtle-text mt-2 text-sm leading-7">
        Prefix (Polish notation) places the operator before its operands ( + A B). Evaluation scans right-to-left using a stack.
      </p>
      {[
        { title: '+ 2 3', body: '2 + 3 = 5' },
        { title: '* + 2 3 4', body: '(+ 2 3) * 4 = 20' },
        { title: '- 5 3', body: '5 - 3 = 2' },
      ].map((item) => (
        <div key={item.title} className="panel-muted rounded-2xl p-4">
          <p className="text-sm font-semibold text-slate-300">{item.title}</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
        </div>
      ))}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Right-to-left', value: 'scan direction', tone: 'orange' },
            { label: 'Single pass', value: 'One pass only', tone: 'green' },
            { label: 'Result on TOP', value: 'Final stack value', tone: 'blue' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Prefix evaluation in three languages" />
      <CodeTabs
        snippets={{ cpp: '// prefix eval', python: '# prefix eval', java: '// prefix eval' }}
        title='Prefix Evaluation'
        note='Scan right-to-left. Operands push. Operator pops two, computes, pushes result.'
      />
    </div>
  </AutoSlideDeck>
);
