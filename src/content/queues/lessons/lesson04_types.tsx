import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildTypesSteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading } from '../../../components/lesson/LessonUI';

export const TypesLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Types', 'Code']}>
    <QueueVizPlayer title="Types of Queues" description="Simple queue, circular queue, deque, and priority queue — behavior and when to use each." accent="orange" inputKind="array" initialInput="10, 20, 30, 40" inputLabel="Values" buildSteps={buildTypesSteps} />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Types" title="Queue variants" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {[
          {t:'Simple Queue',b:'FIFO with enqueue at REAR, dequeue at FRONT. Linear array may waste space.'},
          {t:'Circular Queue',b:'Last position connects to first using modulo arithmetic to reuse slots.'},
          {t:'Deque',b:'Double-ended queue allowing insertion/deletion at both FRONT and REAR.'},
          {t:'Priority Queue',b:'Elements served by priority (min/max), often implemented with a heap.'},
        ].map(x=>(<div key={x.t} className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-slate-200">{x.t}</p><p className="mt-1 text-xs leading-5 text-slate-400">{x.b}</p></div>))}
      </div>
    </section>
    <div className="space-y-3"><SectionHeading kicker="Code" title="Type signatures" /><CodeTabs snippets={{
      cpp: `#include <queue>
#include <deque>
std::queue<int> q;            // simple
std::deque<int> dq;           // double-ended
std::priority_queue<int> pq;  // max-heap priority`,
      python: `from collections import deque
import heapq
q = deque()     # queue / deque
pq = []         # priority queue (heapq)`,
      java: `import java.util.*;
Queue<Integer> q = new ArrayDeque<>();
Deque<Integer> dq = new ArrayDeque<>();
PriorityQueue<Integer> pq = new PriorityQueue<>();`,
    }} /></div>
  </AutoSlideDeck>
);