import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildQueueUsingStacksSteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading } from '../../../components/lesson/LessonUI';

export const QueueUsingStacksLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Design', 'Code']}>
    <QueueVizPlayer title="Implement Queue Using Two Stacks" description="Use inStack and outStack; transfer elements only when outStack is empty to achieve amortized O(1) operations." accent="orange" inputKind="array" initialInput="10, 20, 30, 40" inputLabel="Enqueue values" buildSteps={buildQueueUsingStacksSteps} />
    <section className="panel rounded-3xl p-5"><SectionHeading kicker="Design" title="Two-stack queue" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">{[
        {t:'Enqueue',b:'Push element onto inStack.'},
        {t:'Dequeue/Peek',b:'If outStack empty, move all from inStack to outStack (reverses). Then pop/peek outStack.'},
        {t:'Why FIFO',b:'Double reversal restores original order at outStack top as queue FRONT.'},
        {t:'Complexity',b:'Amortized O(1) per operation, O(n) space.'},
      ].map(x=>(<div key={x.t} className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-slate-200">{x.t}</p><p className="mt-1 text-xs leading-5 text-slate-400">{x.b}</p></div>))}</div>
    </section>
    <div className="space-y-3"><SectionHeading kicker="Code" title="Queue using two stacks" /><CodeTabs snippets={{
      cpp: `class MyQueue { stack<int> inS,outS; void move(){ if(outS.empty()) while(!inS.empty()){outS.push(inS.top()); inS.pop();} } public:
  void push(int x){ inS.push(x); }
  int pop(){ move(); int x=outS.top(); outS.pop(); return x; }
  int peek(){ move(); return outS.top(); }
  bool empty(){ return inS.empty() && outS.empty(); }
};`,
      python: `class MyQueue:
    def __init__(self): self.ins=[]; self.outs=[]
    def _move(self):
        if not self.outs:
            while self.ins: self.outs.append(self.ins.pop())
    def push(self,x): self.ins.append(x)
    def pop(self): self._move(); return self.outs.pop()
    def peek(self): self._move(); return self.outs[-1]
    def empty(self): return not self.ins and not self.outs`,
      java: `class MyQueue { Deque<Integer> inS=new ArrayDeque<>(), outS=new ArrayDeque<>();
  private void move(){ if(outS.isEmpty()) while(!inS.isEmpty()) outS.push(inS.pop()); }
  public void push(int x){ inS.push(x); }
  public int pop(){ move(); return outS.pop(); }
  public int peek(){ move(); return outS.peek(); }
  public boolean empty(){ return inS.isEmpty() && outS.isEmpty(); }
}`,
    }} /></div>
  </AutoSlideDeck>
);