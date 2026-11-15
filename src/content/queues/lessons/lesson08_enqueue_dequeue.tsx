import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildEnqueueDequeueDetailedSteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading } from '../../../components/lesson/LessonUI';

export const EnqueueDequeueLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Execution', 'Code']}>
    <QueueVizPlayer title="Enqueue and Dequeue — Detailed Execution" description="Step-by-step pointer movement, memory/state updates, and edge cases for enqueue and dequeue." accent="orange" inputKind="array" initialInput="10, 20, 30" inputLabel="Values" buildSteps={buildEnqueueDequeueDetailedSteps} note="Dequeue removes from FRONT and advances the pointer/index; elements are not shifted." />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Execution" title="Detailed step-by-step behavior" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">{[
        {t:'Initial state',b:'Empty queue: FRONT/REAR indicate no elements. Guards prevent underflow.'},
        {t:'Enqueue execution',b:'Place element at REAR position and update REAR (and FRONT on first insert). Size increases.'},
        {t:'Dequeue execution',b:'Read/remove FRONT element and advance FRONT. If queue becomes empty, reset pointers.'},
        {t:'Edge cases',b:'Overflow on full fixed queue; underflow on empty dequeue/peek; pointer consistency after last removal.'},
      ].map(x=>(<div key={x.t} className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-slate-200">{x.t}</p><p className="mt-1 text-xs leading-5 text-slate-400">{x.b}</p></div>))}</div>
    </section>
    <div className="space-y-3"><SectionHeading kicker="Code" title="Guarded operations" /><CodeTabs snippets={{
      cpp: `void enqueue(int x){
  if(isFull()){ cout<<"Overflow"; return; }
  if(front==-1) front=0;
  arr[++rear]=x;
}
int dequeue(){
  if(isEmpty()){ cout<<"Underflow"; return -1; }
  int x=arr[front++];
  if(front>rear){ front=rear=-1; }
  return x;
}`,
      python: `def enqueue(self,x):
    if self.is_full(): raise OverflowError('Overflow')
    if self.front==-1: self.front=0
    self.rear+=1; self.arr[self.rear]=x

def dequeue(self):
    if self.is_empty(): raise IndexError('Underflow')
    x=self.arr[self.front]; self.front+=1
    if self.front>self.rear: self.front=self.rear=-1
    return x`,
      java: `void enqueue(int x){ if(isFull()) throw new IllegalStateException("Overflow"); if(front==-1) front=0; arr[++rear]=x; }
int dequeue(){ if(isEmpty()) throw new NoSuchElementException("Underflow"); int x=arr[front++]; if(front>rear){front=rear=-1;} return x; }`,
    }} /></div>
  </AutoSlideDeck>
);