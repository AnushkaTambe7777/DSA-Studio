import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import StackVizPlayer from '../../../components/viz/StackVizPlayer';
import { buildDailyTemperaturesSteps } from '../../../lib/viz/stacks';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';

export const DailyTemperaturesLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
<StackVizPlayer
        title="Daily Temperatures"
        description="Given a list of daily temperatures, return how many days until a warmer temperature. Maintain a monotonic decreasing stack of indices."
        note="For each temperature, pop all cooler days from the stack. The warmer day's index minus the cooled day's index is the answer."
        accent="orange"
        inputKind="array"
        initialInput="73, 74, 75, 71, 69, 72, 76, 73"
        inputLabel="Temperatures"
        buildSteps={buildDailyTemperaturesSteps}
      />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Daily Temperatures" title="Daily Temperatures" />
      <p className="subtle-text mt-2 text-sm leading-7">
        For each day, find how many days you must wait until a warmer temperature appears. If no warmer day exists, the answer is 0.
      </p>
      {[
        { title: '[73, 74, 75, 71, 69, 72, 76, 73]', body: 'Result: [1, 1, 4, 2, 1, 1, 0, 0]' },
        { title: 'Explain', body: 'i=0: 73 → no warmer ahead → 0 (but i=1: 74 > 73 → 1). i=2: 75 → wait 1 (i=1) + 1 (direct) = 2...' },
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
      <SectionHeading kicker="Code" title="Daily Temperatures in three languages" />
      <CodeTabs
        snippets={{ cpp: '// daily temps', python: '# daily temps', java: '// daily temps' }}
        title='Daily Temperatures'
        note='Use a monotonic decreasing stack. Pop when a warmer temperature arrives.'
      />
    </div>
  </AutoSlideDeck>
);
