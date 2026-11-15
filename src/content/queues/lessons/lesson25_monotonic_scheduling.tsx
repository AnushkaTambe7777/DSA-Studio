import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildMonotonicSchedulingSteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading } from '../../../components/lesson/LessonUI';

export const MonotonicSchedulingLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Monotonic & Priority', 'Code']}>
    <QueueVizPlayer title="Monotonic Queue and Priority-Based Scheduling" description="Monotonic deque maintains ordered candidates for range queries; priority-based scheduling serves highest-priority tasks first." accent="orange" inputKind="array" initialInput="4, 2, 6, 1, 5, 3" inputLabel="Values / priorities" buildSteps={buildMonotonicSchedulingSteps} />
    <section className="panel rounded-3xl p-5"><SectionHeading kicker="Advanced" title="Monotonic queue and scheduling" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">{[
        {t:'Monotonic queue',b:'A deque kept in monotonic order (increasing/decreasing) by removing elements that can never be optimal, enabling O(1) range extremum queries.'},
        {t:'Optimization pattern',b:'Used in sliding window max/min, DP optimizations, and streaming problems where stale/dominated candidates are discarded.'},
        {t:'Priority-based scheduling',b:'Tasks/jobs are ordered and dispatched by priority (often via a priority queue/heap) to meet service policies.'},
        {t:'Tradeoffs',b:'Monotonic queues give amortized O(1) maintenance; priority queues give O(log n) updates with flexible priorities.'},
      ].map(x=>(<div key={x.t} className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-slate-200">{x.t}</p><p className="mt-1 text-xs leading-5 text-slate-400">{x.b}</p></div>))}</div>
    </section>
    <div className="space-y-3"><SectionHeading kicker="Code" title="Monotonic queue & priority scheduling" /><CodeTabs snippets={{
      cpp: `// Monotonic decreasing deque (range max candidate)
deque<int> dq; // stores values/indices in decreasing order
auto push = [&](int x){ while(!dq.empty() && dq.back() < x) dq.pop_back(); dq.push_back(x); };
// Priority-based scheduling (max priority first)
priority_queue<pair<int,int>> pq; // {priority, taskId}
pq.push({5,1}); pq.push({2,2}); auto [p,id]=pq.top(); pq.pop();`,
      python: `from collections import deque
import heapq
# Monotonic decreasing deque
dq = deque()
def push(x):
    while dq and dq[-1] < x: dq.pop()
    dq.append(x)
# Priority-based scheduling (max priority)
pq = []
for pr, tid in [(5,1),(2,2),(6,3)]: heapq.heappush(pq, (-pr, tid))
pr, tid = heapq.heappop(pq); pr = -pr`,
      java: `// Monotonic decreasing deque
Deque<Integer> dq = new ArrayDeque<>();
void push(int x){ while(!dq.isEmpty() && dq.peekLast() < x) dq.pollLast(); dq.offerLast(x); }
// Priority-based scheduling
PriorityQueue<int[]> pq = new PriorityQueue<>((a,b)->b[0]-a[0]); // {priority,id}
pq.offer(new int[]{5,1}); pq.offer(new int[]{2,2}); int[] top = pq.poll();`,
    }} /></div>
  </AutoSlideDeck>
);