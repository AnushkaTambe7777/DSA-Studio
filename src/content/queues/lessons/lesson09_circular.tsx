import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildCircularQueueSteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';

export const CircularQueueLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Wraparound', 'Code']}>
    <QueueVizPlayer title="Circular Queue Implementation" description="Fixed-size circular array where FRONT/REAR wrap using modulo arithmetic to reuse freed slots." accent="blue" inputKind="none" buildSteps={buildCircularQueueSteps} note="rear = (rear + 1) % capacity, front = (front + 1) % capacity. Full when (rear+1)%capacity == front." />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Circular" title="Circular queue behavior" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">{[
        {t:'Modulo wraparound',b:'rear = (rear + 1) % capacity and front = (front + 1) % capacity connect end to start.'},
        {t:'Reusing space',b:'After dequeues, new elements can occupy earlier indices without shifting.'},
        {t:'Empty / Full',b:'Empty when size==0 (or front==-1). Full when (rear+1)%capacity == front (or size==capacity).'},
        {t:'Fixed-size efficiency',b:'All operations O(1) with constant memory and no wasted traversal.'},
      ].map(x=>(<div key={x.t} className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-slate-200">{x.t}</p><p className="mt-1 text-xs leading-5 text-slate-400">{x.b}</p></div>))}</div>
      <div className="mt-4"><PropertyChips items={[{label:'rear update', value:'(rear+1)%cap', tone:'orange'},{label:'front update', value:'(front+1)%cap', tone:'blue'},{label:'Ops', value:'O(1)', tone:'green'}]} /></div>
    </section>
    <div className="space-y-3"><SectionHeading kicker="Code" title="Circular queue implementations" /><CodeTabs snippets={{
      cpp: `class CircularQueue {
  int *arr, cap, front, rear, size;
public:
  CircularQueue(int c):cap(c),front(0),rear(-1),size(0){arr=new int[c];}
  bool isFull(){return size==cap;} bool isEmpty(){return size==0;}
  void enqueue(int x){ if(isFull()) return; rear=(rear+1)%cap; arr[rear]=x; size++; }
  int dequeue(){ if(isEmpty()) return -1; int x=arr[front]; front=(front+1)%cap; size--; return x; }
};`,
      python: `class CircularQueue:
    def __init__(self,cap):
        self.arr=[None]*cap; self.cap=cap; self.front=0; self.rear=-1; self.size=0
    def enqueue(self,x):
        if self.size==self.cap: return False
        self.rear=(self.rear+1)%self.cap; self.arr[self.rear]=x; self.size+=1; return True
    def dequeue(self):
        if self.size==0: return None
        x=self.arr[self.front]; self.front=(self.front+1)%self.cap; self.size-=1; return x`,
      java: `class CircularQueue {
  int[] arr; int front=0,rear=-1,size=0,cap;
  CircularQueue(int c){cap=c; arr=new int[c];}
  boolean isFull(){return size==cap;} boolean isEmpty(){return size==0;}
  void enqueue(int x){ if(isFull()) return; rear=(rear+1)%cap; arr[rear]=x; size++; }
  int dequeue(){ if(isEmpty()) return -1; int x=arr[front]; front=(front+1)%cap; size--; return x; }
}`,
    }} /></div>
  </AutoSlideDeck>
);