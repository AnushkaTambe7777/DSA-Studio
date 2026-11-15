import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildOperationsSteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';

export const OperationsLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Complexity', 'Code']}>
    <QueueVizPlayer title="Queue Operations and Complexity" description="Enqueue, dequeue, peek/front, rear, isEmpty, isFull — with step-by-step state and complexity." accent="green" inputKind="array" initialInput="10, 20, 30, 40" inputLabel="Values" buildSteps={buildOperationsSteps} />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Operations" title="Core operations" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {[{t:'enqueue(x)',b:'Insert at REAR. O(1).'},{t:'dequeue()',b:'Remove from FRONT. O(1).'},{t:'peek()/front()',b:'Read FRONT without removal. O(1).'},{t:'rear()',b:'Read REAR element. O(1).'},{t:'isEmpty()',b:'True when size is 0. O(1).'},{t:'isFull()',b:'True when fixed capacity reached. O(1).'}].map(x=>(<div key={x.t} className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-neon-green">{x.t}</p><p className="mt-1 text-xs leading-5 text-slate-400">{x.b}</p></div>))}
      </div>
      <div className="mt-4"><PropertyChips items={[{label:'Enqueue', value:'O(1)', tone:'green'},{label:'Dequeue', value:'O(1)', tone:'green'},{label:'Peek', value:'O(1)', tone:'blue'},{label:'Space', value:'O(n)', tone:'orange'}]} /></div>
    </section>
    <div className="space-y-3"><SectionHeading kicker="Code" title="Operations" /><CodeTabs snippets={{
      cpp: `void enqueue(int x){ if(rear==cap-1) return; if(front==-1) front=0; arr[++rear]=x; }
int dequeue(){ if(front==-1||front>rear) return -1; return arr[front++]; }
int peek(){ return (front==-1)? -1 : arr[front]; }`,
      python: `def enqueue(q, x): q.append(x)
def dequeue(q): return q.popleft() if q else None
def peek(q): return q[0] if q else None`,
      java: `void enqueue(int x){ if(rear==cap-1) return; if(front==-1) front=0; a[++rear]=x; }
int dequeue(){ if(front==-1||front>rear) throw new RuntimeException(); return a[front++]; }
int peek(){ return (front==-1)? -1 : a[front]; }`,
    }} note="Standard queue operations are constant time with proper FRONT/REAR management." /></div>
  </AutoSlideDeck>
);