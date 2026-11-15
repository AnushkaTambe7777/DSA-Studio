import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';
import type { VizStep } from '../../../lib/viz/types';


const buildSteps = (): VizStep[] => [
  { nodes: [{ value: 10, id: '0', state: 'visited' as const }, { value: 20, id: '1', state: 'active' as const }], listType: 'singly' as const, message: 'Step' },
];

export const BalancedParenthesesLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
<LinkedListVizPlayer
        title="Balanced Parentheses"
        description="Check if a parentheses string is balanced using a stack. Every opening bracket gets a matching closing bracket."
        note="Process each character left-to-right. Push opening brackets. Pop and match when a closing bracket arrives."
        accent="blue"
      buildSteps={buildSteps}
      />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Balanced" title="Balanced Parentheses" />
      <p className="subtle-text mt-2 text-sm leading-7">
        A parentheses string is <strong className="text-white">balanced</strong> if every opening bracket
        has a corresponding closing bracket in the correct order.
      </p>
      {[
        { title: '()', body: 'Simple pair. Always balanced.' },
        { title: '()[]{}', body: 'Mixed types. Balanced if properly nested.' },
        { title: '()', body: 'Mismatched. Closing without opening.' },
        { title: '(()', body: 'Extra opening. Not balanced.' },
      ].map((item) => (
        <div key={item.title} className="panel-muted rounded-2xl p-4">
          <p className="text-sm font-semibold text-slate-300">{item.title}</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
        </div>
      ))}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Balanced', value: 'yes', tone: 'green' },
            { label: 'Unbalanced', value: 'no', tone: 'orange' },
            { label: 'Algorithm', value: 'Stack-based', tone: 'blue' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Balanced parentheses in three languages" />
      <CodeTabs
        snippets={{ cpp: '// balanced parens', python: '# balanced parens', java: '// balanced parens' }}
        title='Balanced Parentheses'
        note='Use a stack. Push opening brackets. Pop and compare with closing brackets.'
      />
    </div>
  </AutoSlideDeck>
);
