import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildPriorityQueueSteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading, PropertyChips } from '../../../components/lesson/LessonUI';

export const PriorityQueueLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Heap', 'Code']}>
    <QueueVizPlayer title="Priority Queue Implementation" description="Elements are served by priority (not insertion order). Commonly implemented with a binary heap." accent="green" inputKind="array" initialInput="30, 10, 50, 20, 40" inputLabel="Values / priorities" buildSteps={buildPriorityQueueSteps} note="Insertion and extract-max/min maintain heap property in O(log n)." />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Priority" title="Priority queue behavior" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">{[
        {t:'Ordering',b:'Highest (or lowest) priority element is removed first, regardless of arrival time.'},
        {t:'Array implementation',b:'Unsorted insert O(1), extract O(n); or sorted insert O(n), extract O(1).'},
        {t:'Heap implementation',b:'Binary heap gives O(log n) insert and extract while keeping top priority accessible.'},
        {t:'Use cases',b:'Task scheduling, Dijkstra/graph algorithms, event simulation, bandwidth management.'},
      ].map(x=>(<div key={x.t} className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-slate-200">{x.t}</p><p className="mt-1 text-xs leading-5 text-slate-400">{x.b}</p></div>))}</div>
      <div className="mt-4"><PropertyChips items={[{label:'Insert (heap)', value:'O(log n)', tone:'blue'},{label:'Extract', value:'O(log n)', tone:'blue'},{label:'Peek top', value:'O(1)', tone:'green'}]} /></div>
    </section>
    <div className="space-y-3"><SectionHeading kicker="Code" title="Priority queue implementations" /><CodeTabs snippets={{
      cpp: `#include <queue>
#include <vector>
std::priority_queue<int> maxpq; // max-heap
maxpq.push(30); maxpq.push(10); maxpq.push(50);
int top = maxpq.top(); // 50
maxpq.pop();`,
      python: `import heapq
pq = []
for v in [30,10,50,20,40]:
    heapq.heappush(pq, -v)  # max-heap via negation
top = -heapq.heappop(pq)    # 50`,
      java: `import java.util.*;
PriorityQueue<Integer> pq = new PriorityQueue<>(Collections.reverseOrder());
pq.offer(30); pq.offer(10); pq.offer(50);
int top = pq.poll(); // 50`,
    }} /></div>
  </AutoSlideDeck>
);