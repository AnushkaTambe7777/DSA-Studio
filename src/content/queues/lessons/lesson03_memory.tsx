import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildMemorySteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading } from '../../../components/lesson/LessonUI';

export const MemoryLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Memory', 'Code']}>
    <QueueVizPlayer title="Memory Representation of Queues" description="Compare contiguous array storage vs dynamic linked-node storage for queues." accent="blue" inputKind="array" initialInput="10, 20, 30, 40" inputLabel="Values" buildSteps={buildMemorySteps} />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Memory" title="Array vs Linked List representation" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <div className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-slate-200">Array-based</p><p className="mt-1 text-xs leading-5 text-slate-400">Contiguous slots with index-based FRONT/REAR. Fast, cache-friendly, but fixed capacity in simple form.</p></div>
        <div className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-slate-200">Linked-list-based</p><p className="mt-1 text-xs leading-5 text-slate-400">Nodes allocated dynamically with next pointers. FRONT=head, REAR=tail. No fixed capacity, pointer overhead.</p></div>
      </div>
    </section>
    <div className="space-y-3"><SectionHeading kicker="Code" title="Node and array structures" /><CodeTabs snippets={{
      cpp: `// Array queue
int q[100]; int front=-1,rear=-1;\n// Linked queue node
struct Node{ int data; Node* next; Node(int v):data(v),next(nullptr){} };`,
      python: `# Array queue
q = [None]*100; front=rear=-1\n# Linked queue node
class Node:
    def __init__(self,data): self.data=data; self.next=None`,
      java: `// Array queue
int[] q=new int[100]; int front=-1,rear=-1;\n// Linked queue node
class Node{ int data; Node next; Node(int d){data=d;} }`,
    }} /></div>
  </AutoSlideDeck>
);