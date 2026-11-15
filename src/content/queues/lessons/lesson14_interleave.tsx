import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildInterleaveSteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading } from '../../../components/lesson/LessonUI';

export const InterleaveLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Algorithm', 'Code']}>
    <QueueVizPlayer title="Interleave First and Second Half of a Queue" description="Split first half into an auxiliary queue, then alternately enqueue elements from first and second halves." accent="orange" inputKind="array" initialInput="1, 2, 3, 4, 5, 6" inputLabel="Queue values" buildSteps={buildInterleaveSteps} note="Assumes even length; for odd length, handle middle element per problem statement." />
    <section className="panel rounded-3xl p-5"><SectionHeading kicker="Algorithm" title="Interleave halves" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">{[
        {t:'Split',b:'Dequeue first n/2 elements into an auxiliary queue.'},
        {t:'Merge',b:'Alternately enqueue from auxiliary queue (first half) and from original queue front (second half).'},
        {t:'Result',b:'Elements become a1,b1,a2,b2,... preserving relative order within halves.'},
        {t:'Complexity',b:'Time O(n), Space O(n/2).'},
      ].map(x=>(<div key={x.t} className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-slate-200">{x.t}</p><p className="mt-1 text-xs leading-5 text-slate-400">{x.b}</p></div>))}</div>
    </section>
    <div className="space-y-3"><SectionHeading kicker="Code" title="Interleave queue halves" /><CodeTabs snippets={{
      cpp: `void interleave(queue<int>& q){
  int half=q.size()/2; queue<int> first;
  for(int i=0;i<half;i++){ first.push(q.front()); q.pop(); }
  while(!first.empty()){ q.push(first.front()); first.pop(); q.push(q.front()); q.pop(); }
}`,
      python: `from collections import deque

def interleave(q):
    half=len(q)//2; first=deque()
    for _ in range(half): first.append(q.popleft())
    while first:
        q.append(first.popleft())
        q.append(q.popleft())`,
      java: `static void interleave(Queue<Integer> q){
  int half=q.size()/2; Queue<Integer> first=new ArrayDeque<>();
  for(int i=0;i<half;i++) first.offer(q.poll());
  while(!first.isEmpty()){ q.offer(first.poll()); q.offer(q.poll()); }
}`,
    }} /></div>
  </AutoSlideDeck>
);