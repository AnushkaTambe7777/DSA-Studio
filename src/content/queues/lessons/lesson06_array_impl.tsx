import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildArrayQueueSteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';

export const ArrayImplLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
    <QueueVizPlayer title="Implementing Queue Using Arrays" description="Fixed-size array queue with FRONT/REAR indices. Enqueue/dequeue without shifting, overflow/underflow behavior." accent="blue" inputKind="array" initialInput="10, 20, 30, 40, 50" inputLabel="Values" buildSteps={buildArrayQueueSteps} note="Linear array queue does not shift elements on dequeue; space can be wasted unless circular indexing is used." />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Implementation" title="Array-based queue" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">{[
        {t:'Initialization',b:'front = rear = -1. Capacity is fixed by array size.'},
        {t:'Enqueue',b:'If first element set front=0, increment rear, place value. Overflow if rear reaches capacity-1 (linear).'},
        {t:'Dequeue',b:'Return arr[front], advance front. No shifting of elements. Underflow if empty.'},
        {t:'Limitations',b:'Linear array wastes freed slots after dequeues; circular queue addresses this.'},
      ].map(x=>(<div key={x.t} className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-slate-200">{x.t}</p><p className="mt-1 text-xs leading-5 text-slate-400">{x.b}</p></div>))}</div>
      <div className="mt-4"><PropertyChips items={[{label:'Enqueue', value:'O(1)', tone:'green'},{label:'Dequeue', value:'O(1)', tone:'green'},{label:'Space', value:'O(capacity)', tone:'orange'}]} /></div>
    </section>
    <div className="space-y-3"><SectionHeading kicker="Code" title="Array queue implementations" /><CodeTabs snippets={{
      cpp: `class ArrayQueue {
  int *arr, cap, front, rear;
public:
  ArrayQueue(int c): cap(c), front(-1), rear(-1) { arr = new int[c]; }
  bool isFull(){ return rear == cap-1; }
  bool isEmpty(){ return front == -1 || front > rear; }
  void enqueue(int x){ if(isFull()) return; if(front==-1) front=0; arr[++rear]=x; }
  int dequeue(){ if(isEmpty()) return -1; int x=arr[front++]; if(front>rear){front=rear=-1;} return x; }
};`,
      python: `class ArrayQueue:
    def __init__(self, cap):
        self.arr=[None]*cap; self.cap=cap; self.front=-1; self.rear=-1
    def is_full(self): return self.rear == self.cap-1
    def is_empty(self): return self.front == -1 or self.front > self.rear
    def enqueue(self,x):
        if self.is_full(): return False
        if self.front == -1: self.front = 0
        self.rear += 1; self.arr[self.rear]=x; return True
    def dequeue(self):
        if self.is_empty(): return None
        x=self.arr[self.front]; self.front += 1
        if self.front > self.rear: self.front=self.rear=-1
        return x`,
      java: `class ArrayQueue {
  int[] arr; int front=-1, rear=-1, cap;
  ArrayQueue(int c){ cap=c; arr=new int[c]; }
  boolean isFull(){ return rear==cap-1; }
  boolean isEmpty(){ return front==-1 || front>rear; }
  void enqueue(int x){ if(isFull()) return; if(front==-1) front=0; arr[++rear]=x; }
  int dequeue(){ if(isEmpty()) return -1; int x=arr[front++]; if(front>rear){front=rear=-1;} return x; }
}`,
    }} note="Dequeue advances FRONT; elements are not shifted in O(n)." /></div>
  </AutoSlideDeck>
);