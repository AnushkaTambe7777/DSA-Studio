import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildIntroSteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';

export const IntroLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Concept', 'Code']}>
    <QueueVizPlayer
      title="Introduction to Queues"
      description="A queue is a linear FIFO (First In, First Out) data structure. Elements are added at REAR and removed from FRONT."
      note="Think of a line at a ticket counter: the first person to join is the first served."
      accent="blue"
      inputKind="array"
      initialInput="10, 20, 30, 40"
      inputLabel="Values"
      buildSteps={buildIntroSteps}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Concept" title="What is a queue?" />
      <p className="subtle-text mt-2 text-sm leading-7">
        A <strong className="text-white">queue</strong> is a linear data structure that follows <strong className="text-white">FIFO</strong> (First In, First Out).
        Insertions happen at the <strong className="text-neon-orange">REAR</strong> (enqueue) and deletions happen at the <strong className="text-neon-blue">FRONT</strong> (dequeue).
      </p>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {[
          { title: 'Why queues exist', body: 'They model fair, ordered processing where the earliest request must be handled first.' },
          { title: 'Real-world applications', body: 'Task scheduling, print spooling, buffering, BFS traversal, request handling, and messaging systems.' },
          { title: 'Queue vs Array', body: 'Arrays allow random access; queues restrict access to FRONT/REAR operations in FIFO order.' },
          { title: 'Queue vs Linked List', body: 'A linked list is a general structure; a queue enforces FIFO behavior using pointers/indices at ends.' },
        ].map((item) => (
          <div key={item.title} className="panel-muted rounded-2xl p-4">
            <p className="text-sm font-semibold text-slate-200">{item.title}</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <PropertyChips items={[{ label: 'Order', value: 'FIFO', tone: 'blue' }, { label: 'Insert', value: 'REAR (enqueue)', tone: 'orange' }, { label: 'Remove', value: 'FRONT (dequeue)', tone: 'green' }]} />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Queue representation in three languages" />
      <CodeTabs
        snippets={{
          cpp: `#include <queue>
#include <iostream>
using namespace std;
int main() {
  queue<int> q;
  q.push(10); // enqueue
  q.push(20);
  cout << q.front() << "\\n"; // 10
  q.pop(); // dequeue
  cout << q.front() << "\\n"; // 20
}`,
          python: `from collections import deque

q = deque()
q.append(10)      # enqueue at REAR
q.append(20)
print(q[0])       # FRONT -> 10
q.popleft()       # dequeue from FRONT
print(q[0])       # 20`,
          java: `import java.util.*;
class Main {
  public static void main(String[] args) {
    Queue<Integer> q = new ArrayDeque<>();
    q.offer(10); // enqueue
    q.offer(20);
    System.out.println(q.peek()); // FRONT 10
    q.poll(); // dequeue
    System.out.println(q.peek()); // 20
  }
}`,
        }}
        title="Basic Queue Usage"
        note="Enqueue adds at REAR, dequeue removes from FRONT, preserving FIFO order."
      />
    </div>
  </AutoSlideDeck>
);