import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildGenerateBinarySteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading } from '../../../components/lesson/LessonUI';

export const GenerateBinaryLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Algorithm', 'Code']}>
    <QueueVizPlayer title="Generate Binary Numbers from 1 to N Using Queue" description="Generate binary representations in order by dequeuing a string and enqueuing s+'0' and s+'1'." accent="blue" inputKind="string" initialInput="10" inputLabel="n" buildSteps={buildGenerateBinarySteps} />
    <section className="panel rounded-3xl p-5"><SectionHeading kicker="Algorithm" title="Binary number generation" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">{[
        {t:'Initialize',b:'Enqueue "1" as the first binary number.'},
        {t:'Repeat n times',b:'Dequeue front as current answer, then enqueue current+"0" and current+"1".'},
        {t:'Why queue',b:'FIFO ensures numbers are generated in increasing binary/value order.'},
        {t:'Complexity',b:'Time O(n), Space O(n).'},
      ].map(x=>(<div key={x.t} className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-slate-200">{x.t}</p><p className="mt-1 text-xs leading-5 text-slate-400">{x.b}</p></div>))}</div>
    </section>
    <div className="space-y-3"><SectionHeading kicker="Code" title="Generate binary numbers 1..n" /><CodeTabs snippets={{
      cpp: `vector<string> generateBinary(int n){
  vector<string> res; queue<string> q; q.push("1");
  for(int i=0;i<n;i++){ string s=q.front(); q.pop(); res.push_back(s); q.push(s+"0"); q.push(s+"1"); }
  return res;
}`,
      python: `from collections import deque

def generate_binary(n):
    res=[]; q=deque(["1"])
    for _ in range(n):
        s=q.popleft(); res.append(s)
        q.append(s+"0"); q.append(s+"1")
    return res`,
      java: `static List<String> generateBinary(int n){
  List<String> res=new ArrayList<>(); Queue<String> q=new ArrayDeque<>();
  q.offer("1");
  for(int i=0;i<n;i++){ String s=q.poll(); res.add(s); q.offer(s+"0"); q.offer(s+"1"); }
  return res;
}`,
    }} /></div>
  </AutoSlideDeck>
);