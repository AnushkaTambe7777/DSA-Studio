import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';

export const RecursionAndBacktrackingLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
<LinkedListVizPlayer
        title="Recursion & Backtracking Call Stack"
        description="Recursive function calls use the call stack. Each call pushes a frame; returns pop frames. Backtracking explores choices and undoes to try alternatives."
        note="Every recursive call adds a stack frame with its local variables and return address. Base case stops recursion. Backtracking explores, then undo to try alternatives."
        accent="blue"
        buildSteps={() => [{ nodes: [{ id: 'n0', value: 'Call Stack', address: '0x1000', state: 'active', pointers: ['TOP'] }], listType: 'singly' as const, message: 'Recursion uses the call stack.' }]}
      />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Recursion" title="Recursion & Backtracking Call Stack" />
      <p className="subtle-text mt-2 text-sm leading-7">
        Recursion uses the call stack: each function call pushes a frame with local variables and return address. Base case terminates recursion. Backtracking explores a choice, then undoes (pops the frame) to try the next alternative.
      </p>
      {[
        { title: 'Call stack grows', body: 'Each recursive call pushes a frame' },
        { title: 'Base case stops', body: 'Prevents infinite recursion' },
        { title: 'Backtracking', body: 'Undo and try next alternative' },
      ].map((item) => (
        <div key={item.title} className="panel-muted rounded-2xl p-4">
          <p className="text-sm font-semibold text-slate-300">{item.title}</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
        </div>
      ))}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Call stack', value: 'LIFO structure', tone: 'blue' },
            { label: 'Base case', value: 'Termination condition', tone: 'green' },
            { label: 'Backtracking', value: 'undo & retry', tone: 'orange' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Recursion in three languages" />
      <CodeTabs
        snippets={{ cpp: '// recursion', python: '# recursion', java: '// recursion' }}
        title='Recursion & Backtracking'
        note='Each call pushes a frame. Base case returns. Backtracking undoes and tries next branch.'
      />
    </div>
  </AutoSlideDeck>
);
