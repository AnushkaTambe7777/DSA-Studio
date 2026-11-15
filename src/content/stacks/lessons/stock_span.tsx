import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';
import type { VizStep } from '../../../lib/viz/types';


const buildSteps = (): VizStep[] => [
  { nodes: [{ value: 10, id: '0', state: 'visited' as const }, { value: 20, id: '1', state: 'active' as const }], listType: 'singly' as const, message: 'Step' },
];

export const StockSpanLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
<LinkedListVizPlayer
        title="Stock Span Problem"
        description="For each day's stock price, count how many consecutive days before had a price ≤ current. A monotonic decreasing stack maintains candidate spans."
        note="Each element pushes to stack. When a higher price arrives, pop and calculate spans. The span is the distance from the current day to the day after the popped element."
        accent="blue"
      buildSteps={buildSteps}
      />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Stock Span" title="Stock Span Problem" />
      <p className="subtle-text mt-2 text-sm leading-7">
        The stock span problem: given a list of daily stock prices, compute the span of each day's price. The span is the maximum number of consecutive days (before the current day) where the price was less than or equal to the current day's price.
      </p>
      {[
        { title: '[100, 80, 60, 70, 60, 75, 85]', body: 'Spans: [1, 1, 1, 2, 1, 4, 6]' },
        { title: 'Explain', body: 'Day 0: 100 → span 1. Day 1: 80 → span 1. Day 2: 60 → span 1. Day 3: 70 → 80 > 70? no, so span 2 (includes day 2). Day 4: 60 → span 1. Day 5: 75 → 60 ≤ 75? pop, 80 > 75? stop. span = 1 + 5 - 1 = 4. Day 6: 85 → 75 ≤ 85? pop, 60 ≤ 85? pop, 80 ≤ 85? pop, 100 > 85? stop. span = 1 + 6 - 0 = 6.' },
      ].map((item) => (
        <div key={item.title} className="panel-muted rounded-2xl p-4">
          <p className="text-sm font-semibold text-slate-300">{item.title}</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
        </div>
      ))}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Monotonic stack', value: 'decreasing', tone: 'blue' },
            { label: 'One pass', value: 'O(n)', tone: 'green' },
            { label: 'Each element', value: 'processed once', tone: 'green' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Stock Span in three languages" />
      <CodeTabs
        snippets={{ cpp: '// stock span', python: '# stock span', java: '// stock span' }}
        title='Stock Span'
        note='Use a monotonic decreasing stack. Pop when previous price ≤ current price.'
      />
    </div>
  </AutoSlideDeck>
);
