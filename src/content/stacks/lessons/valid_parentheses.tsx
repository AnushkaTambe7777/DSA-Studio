import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';
import type { VizStep } from '../../../lib/viz/types';


const buildSteps = (): VizStep[] => [
  { nodes: [{ value: 10, id: '0', state: 'visited' as const }, { value: 20, id: '1', state: 'active' as const }], listType: 'singly' as const, message: 'Step' },
];

export const ValidParenthesesLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
<LinkedListVizPlayer
        title="Valid Parentheses"
        description="Validate that a parentheses string is properly nested. Supports (), {}, []. Every closing bracket must match the most recent unmatched opening bracket."
        note="Process left-to-right. Use a stack. When a closing bracket arrives, pop and check it matches the opening bracket."
        accent="blue"
      buildSteps={buildSteps}
      />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Valid" title="Valid Parentheses" />
      <p className="subtle-text mt-2 text-sm leading-7">
        A parentheses string is <strong className="text-white">valid</strong> if every closing bracket
        matches the most recent unmatched opening bracket of the same type.
      </p>
      {[
        { title: '()[]{}', body: 'All properly nested. Valid.' },
        { title: '([)]', body: 'Cross-nested. Invalid.' },
        { title: '(]', body: 'Mismatched types. Invalid.' },
        { title: '(((', body: 'Extra openings. Invalid.' },
      ].map((item) => (
        <div key={item.title} className="panel-muted rounded-2xl p-4">
          <p className="text-sm font-semibold text-slate-300">{item.title}</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
        </div>
      ))}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Valid', value: 'yes', tone: 'green' },
            { label: 'Invalid', value: 'no', tone: 'orange' },
            { label: 'Types', value: '(), {}, []', tone: 'blue' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Valid parentheses in three languages" />
      <CodeTabs
        snippets={{ cpp: '// valid parens', python: '# valid parens', java: '// valid parens' }}
        title='Valid Parentheses'
        note='Use a stack. Pop and check match with closing bracket.'
      />
    </div>
  </AutoSlideDeck>
);
