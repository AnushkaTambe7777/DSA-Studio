import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildStructureSteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';

export const StructureLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Pointers', 'Code']}>
    <QueueVizPlayer title="Queue Structure and Pointers" description="Understand FRONT and REAR pointers, empty/full conditions, and how enqueue/dequeue update them." accent="blue" inputKind="array" initialInput="10, 20, 30, 40" inputLabel="Values" buildSteps={buildStructureSteps} />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Structure" title="FRONT and REAR" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {[
          { title: 'FRONT', body: 'Points to the first element. Dequeue removes from FRONT and advances it.' },
          { title: 'REAR', body: 'Points to the last element. Enqueue inserts after REAR and updates it.' },
          { title: 'Empty queue', body: 'No elements: FRONT and REAR are null/-1 (representation-dependent). Dequeue/peek must be guarded.' },
          { title: 'Full queue', body: 'In fixed-capacity arrays, enqueue is blocked when capacity is reached (or when circular queue is full).' },
        ].map((c) => (<div key={c.title} className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-slate-200">{c.title}</p><p className="mt-1 text-xs leading-5 text-slate-400">{c.body}</p></div>))}
      </div>
      <div className="mt-4"><PropertyChips items={[{label:'FRONT', value:'dequeue end', tone:'blue'},{label:'REAR', value:'enqueue end', tone:'orange'},{label:'Peek', value:'read FRONT', tone:'green'}]} /></div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Tracking FRONT and REAR" />
      <CodeTabs snippets={{
        cpp: `struct Queue { int arr[100], front=-1, rear=-1; };
bool isEmpty(Queue &q){ return q.front==-1; }
bool isFull(Queue &q){ return q.rear==99; }`,
        python: `class ArrayQueue:
    def __init__(self, cap):
        self.a=[None]*cap; self.front=-1; self.rear=-1
    def is_empty(self): return self.front==-1
    def is_full(self): return self.rear==len(self.a)-1`,
        java: `class ArrayQueue {
  int[] a; int front=-1,rear=-1;
  ArrayQueue(int cap){ a=new int[cap]; }
  boolean isEmpty(){ return front==-1; }
  boolean isFull(){ return rear==a.length-1; }
}`,
      }} note="FRONT/REAR define queue boundaries and determine empty/full behavior." />
    </div>
  </AutoSlideDeck>
);