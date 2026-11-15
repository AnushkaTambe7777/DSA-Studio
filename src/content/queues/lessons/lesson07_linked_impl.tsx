import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildLinkedQueueSteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';

export const LinkedImplLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Pointers', 'Code']}>
    <QueueVizPlayer title="Implementing Queue Using Linked Lists" description="Node-based queue with FRONT (head) and REAR (tail) pointers. Dynamic size, no fixed capacity overflow." accent="green" inputKind="array" initialInput="10, 20, 30, 40" inputLabel="Values" buildSteps={buildLinkedQueueSteps} />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Implementation" title="Linked-list queue" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">{[
        {t:'Node structure',b:'Each node stores data and a next pointer to the following node.'},
        {t:'FRONT / REAR',b:'FRONT points to head (dequeue), REAR points to tail (enqueue).'},
        {t:'Enqueue',b:'Create node, link REAR.next to it, update REAR. If empty, FRONT=REAR=new node.'},
        {t:'Dequeue',b:'Remove FRONT node and advance FRONT to FRONT.next. If becomes empty, set REAR null.'},
      ].map(x=>(<div key={x.t} className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-slate-200">{x.t}</p><p className="mt-1 text-xs leading-5 text-slate-400">{x.b}</p></div>))}</div>
      <div className="mt-4"><PropertyChips items={[{label:'Enqueue', value:'O(1)', tone:'green'},{label:'Dequeue', value:'O(1)', tone:'green'},{label:'Memory', value:'dynamic', tone:'blue'}]} /></div>
    </section>
    <div className="space-y-3"><SectionHeading kicker="Code" title="Linked queue implementations" /><CodeTabs snippets={{
      cpp: `struct Node { int data; Node* next; Node(int v):data(v),next(nullptr){} };
class LinkedQueue {
  Node *front=nullptr, *rear=nullptr;
public:
  void enqueue(int x){ Node* n=new Node(x); if(!rear){front=rear=n;return;} rear->next=n; rear=n; }
  int dequeue(){ if(!front) return -1; Node* t=front; int x=t->data; front=front->next; if(!front) rear=nullptr; delete t; return x; }
};`,
      python: `class Node:
    def __init__(self,data): self.data=data; self.next=None
class LinkedQueue:
    def __init__(self): self.front=self.rear=None
    def enqueue(self,x):
        n=Node(x)
        if not self.rear: self.front=self.rear=n; return
        self.rear.next=n; self.rear=n
    def dequeue(self):
        if not self.front: return None
        x=self.front.data; self.front=self.front.next
        if not self.front: self.rear=None
        return x`,
      java: `class Node{ int data; Node next; Node(int d){data=d;} }
class LinkedQueue{
  Node front=null,rear=null;
  void enqueue(int x){ Node n=new Node(x); if(rear==null){front=rear=n;return;} rear.next=n; rear=n; }
  int dequeue(){ if(front==null) return -1; int x=front.data; front=front.next; if(front==null) rear=null; return x; }
}`,
    }} /></div>
  </AutoSlideDeck>
);