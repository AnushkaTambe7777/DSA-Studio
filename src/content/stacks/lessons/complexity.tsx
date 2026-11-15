import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import { SectionHeading, PropertyChips } from '../../../components/lesson/LessonUI';


export const ComplexityLesson: React.FC = () => (
  <AutoSlideDeck labels={['Growth', 'Costs', 'Comparison']}>
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Growth" title="Compare the curves" />
      <p className="subtle-text mt-3 text-xs leading-5">
        Stack operations are O(1) for push/pop/peek. Any operation requiring position-finding is O(n).
      </p>
    </section>

    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Costs" title="Stack operations at a glance" />
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Push', value: 'O(1)', tone: 'green' },
            { label: 'Pop', value: 'O(1)', tone: 'green' },
            { label: 'Peek/Top', value: 'O(1)', tone: 'blue' },
            { label: 'Search', value: 'O(n)', tone: 'orange' },
            { label: 'Insert at middle', value: 'O(n)', tone: 'orange' },
            { label: 'Delete at middle', value: 'O(n)', tone: 'orange' },
          ]}
        />
      </div>
      <p className="subtle-text mt-4 text-xs leading-5">
        The stack's power is its constant-time core operations. Position-dependent work grows linearly.
      </p>
    </section>

    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Comparison" title="Array vs Stack" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {[
          { title: 'Random access', body: 'Array: O(1) by index. Stack: Not supported.' },
          { title: 'Push/Pop', body: 'Array: O(1). Stack: O(1).' },
          { title: 'Insert/Delete middle', body: 'Array: O(n) shift. Stack: O(n) to find position.' },
          { title: 'Memory', body: 'Array: contiguous. Stack: nodes scattered (linked) or fixed (array).' },
        ].map((item) => (
          <div key={item.title} className="panel-muted rounded-2xl p-4">
            <p className="text-sm font-semibold text-slate-200">{item.title}</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  </AutoSlideDeck>
);
