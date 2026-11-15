import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildReverseQueueSteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading } from '../../../components/lesson/LessonUI';

export const ReverseQueueLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Algorithm', 'Code']}>
    <QueueVizPlayer title="Reverse a Queue" description="Reverse queue order using an auxiliary stack (or recursion): dequeue all to stack, then pop all back to queue." accent="blue" inputKind="array" initialInput="10, 20, 30, 40" inputLabel="Queue values" buildSteps={buildReverseQueueSteps} />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Algorithm" title="Reverse using a stack" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">{[
        {t:'Step 1',b:'Dequeue elements from FRONT one by one and push onto a stack.'},
        {t:'Step 2',b:'Pop elements from the stack and enqueue them back to the queue.'},
        {t:'Why it works',b:'Stack reverses order (LIFO), so reinserting produces reversed queue (FIFO).'},
        {t:'Complexity',b:'Time O(n), Space O(n) for the auxiliary stack.'},
      ].map(x=>(<div key={x.t} className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-slate-200">{x.t}</p><p className="mt-1 text-xs leading-5 text-slate-400">{x.b}</p></div>))}</div>
    </section>
    <div className="space-y-3"><SectionHeading kicker="Code" title="Reverse a queue" /><CodeTabs snippets={{
      cpp: `#include <queue>
#include <stack>
using namespace std;
void reverseQueue(queue<int>& q){
  stack<int> st;
  while(!q.empty()){ st.push(q.front()); q.pop(); }
  while(!st.empty()){ q.push(st.top()); st.pop(); }
}`,
      python: `from collections import deque

def reverse_queue(q):
    st = []
    while q:
        st.append(q.popleft())
    while st:
        q.append(st.pop())`,
      java: `import java.util.*;
static void reverseQueue(Queue<Integer> q){
  Deque<Integer> st = new ArrayDeque<>();
  while(!q.isEmpty()) st.push(q.poll());
  while(!st.isEmpty()) q.offer(st.pop());
}`,
    }} /></div>
  </AutoSlideDeck>
);