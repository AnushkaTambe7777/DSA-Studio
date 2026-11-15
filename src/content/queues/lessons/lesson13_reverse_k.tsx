import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildReverseKSteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading } from '../../../components/lesson/LessonUI';

export const ReverseKLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Algorithm', 'Code']}>
    <QueueVizPlayer title="Reverse First K Elements of a Queue" description="Use a stack to reverse the first k elements, enqueue them back, then rotate remaining elements to preserve their order." accent="green" inputKind="k" initialInput="1, 2, 3, 4, 5; k=3" inputLabel="Queue; k" buildSteps={buildReverseKSteps} />
    <section className="panel rounded-3xl p-5"><SectionHeading kicker="Algorithm" title="Reverse first k" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">{[
        {t:'Reverse k',b:'Dequeue first k elements into a stack, then pop stack back into queue (reversed).'},
        {t:'Restore rest',b:'Dequeue and enqueue the remaining n-k elements to move them behind the reversed prefix.'},
        {t:'Constraints',b:'k must be <= queue size; if k<=0 queue unchanged.'},
        {t:'Complexity',b:'Time O(n), Space O(k).'},
      ].map(x=>(<div key={x.t} className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-slate-200">{x.t}</p><p className="mt-1 text-xs leading-5 text-slate-400">{x.b}</p></div>))}</div>
    </section>
    <div className="space-y-3"><SectionHeading kicker="Code" title="Reverse first k elements" /><CodeTabs snippets={{
      cpp: `void reverseFirstK(queue<int>& q,int k){
  if(k<=0 || k>q.size()) return;
  stack<int> st;
  for(int i=0;i<k;i++){ st.push(q.front()); q.pop(); }
  while(!st.empty()){ q.push(st.top()); st.pop(); }
  for(int i=0;i<(int)q.size()-k;i++){ q.push(q.front()); q.pop(); }
}`,
      python: `from collections import deque

def reverse_first_k(q,k):
    if k<=0 or k>len(q): return
    st=[]
    for _ in range(k): st.append(q.popleft())
    while st: q.append(st.pop())
    for _ in range(len(q)-k): q.append(q.popleft())`,
      java: `static void reverseFirstK(Queue<Integer> q,int k){
  if(k<=0||k>q.size()) return;
  Deque<Integer> st=new ArrayDeque<>();
  for(int i=0;i<k;i++) st.push(q.poll());
  while(!st.isEmpty()) q.offer(st.pop());
  for(int i=0;i<q.size()-k;i++) q.offer(q.poll());
}`,
    }} /></div>
  </AutoSlideDeck>
);