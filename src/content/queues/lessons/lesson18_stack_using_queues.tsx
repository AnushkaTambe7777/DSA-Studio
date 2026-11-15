import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildStackUsingQueuesSteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading } from '../../../components/lesson/LessonUI';

export const StackUsingQueuesLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Design', 'Code']}>
    <QueueVizPlayer title="Implement Stack Using Two Queues" description="Make push costly so newest element ends up at FRONT of primary queue, enabling LIFO pop/top." accent="blue" inputKind="array" initialInput="10, 20, 30" inputLabel="Push values" buildSteps={buildStackUsingQueuesSteps} />
    <section className="panel rounded-3xl p-5"><SectionHeading kicker="Design" title="Two-queue stack" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">{[
        {t:'Push (costly)',b:'Enqueue x to q2, move all from q1 to q2, swap q1/q2 so x is at FRONT.'},
        {t:'Pop/Top',b:'Remove or read FRONT of q1 — corresponds to stack TOP (LIFO).'},
        {t:'Why LIFO',b:'Reordering on each push keeps most recent element at dequeue/front position.'},
        {t:'Complexity',b:'Push O(n), Pop O(1), Space O(n).'},
      ].map(x=>(<div key={x.t} className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-slate-200">{x.t}</p><p className="mt-1 text-xs leading-5 text-slate-400">{x.b}</p></div>))}</div>
    </section>
    <div className="space-y-3"><SectionHeading kicker="Code" title="Stack using two queues" /><CodeTabs snippets={{
      cpp: `class MyStack { queue<int> q1,q2; public:
  void push(int x){ q2.push(x); while(!q1.empty()){ q2.push(q1.front()); q1.pop(); } swap(q1,q2); }
  int pop(){ int x=q1.front(); q1.pop(); return x; }
  int top(){ return q1.front(); }
  bool empty(){ return q1.empty(); }
};`,
      python: `from collections import deque
class MyStack:
    def __init__(self): self.q1=deque(); self.q2=deque()
    def push(self,x):
        self.q2.append(x)
        while self.q1: self.q2.append(self.q1.popleft())
        self.q1,self.q2 = self.q2,self.q1
    def pop(self): return self.q1.popleft()
    def top(self): return self.q1[0]
    def empty(self): return not self.q1`,
      java: `class MyStack { Queue<Integer> q1=new ArrayDeque<>(), q2=new ArrayDeque<>();
  public void push(int x){ q2.offer(x); while(!q1.isEmpty()) q2.offer(q1.poll()); Queue<Integer> t=q1; q1=q2; q2=t; }
  public int pop(){ return q1.poll(); }
  public int top(){ return q1.peek(); }
  public boolean empty(){ return q1.isEmpty(); }
}`,
    }} /></div>
  </AutoSlideDeck>
);