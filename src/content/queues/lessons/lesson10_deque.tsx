import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildDequeSteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading } from '../../../components/lesson/LessonUI';

export const DequeImplLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Operations', 'Code']}>
    <QueueVizPlayer title="Double-Ended Queue (Deque) Implementation" description="Insert and delete from both FRONT and REAR. Supports input-restricted and output-restricted variants." accent="orange" inputKind="array" initialInput="20, 30, 40" inputLabel="Initial values" buildSteps={buildDequeSteps} />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Deque" title="Double-ended queue" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">{[
        {t:'insertFront / deleteFront',b:'Operate at the front end in O(1) with proper structure (doubly linked list or circular array).'},
        {t:'insertRear / deleteRear',b:'Operate at the rear end; standard queue behavior plus rear deletion.'},
        {t:'Input-restricted deque',b:'Insertion allowed at one end only; deletion allowed at both ends.'},
        {t:'Output-restricted deque',b:'Deletion allowed at one end only; insertion allowed at both ends.'},
      ].map(x=>(<div key={x.t} className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-slate-200">{x.t}</p><p className="mt-1 text-xs leading-5 text-slate-400">{x.b}</p></div>))}</div>
    </section>
    <div className="space-y-3"><SectionHeading kicker="Code" title="Deque implementations" /><CodeTabs snippets={{
      cpp: `#include <deque>
std::deque<int> dq;
dq.push_front(10); // insertFront
dq.push_back(20);  // insertRear
dq.pop_front();    // deleteFront
dq.pop_back();     // deleteRear`,
      python: `from collections import deque
dq = deque()
dq.appendleft(10)  # insertFront
dq.append(20)      # insertRear
dq.popleft()       # deleteFront
dq.pop()           # deleteRear`,
      java: `import java.util.*;
Deque<Integer> dq = new ArrayDeque<>();
dq.addFirst(10); // insertFront
dq.addLast(20);  // insertRear
dq.removeFirst(); // deleteFront
dq.removeLast();  // deleteRear`,
    }} note="Use doubly linked list or circular array for O(1) operations at both ends." /></div>
  </AutoSlideDeck>
);