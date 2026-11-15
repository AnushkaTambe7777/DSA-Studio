import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildFirstNegativeSteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading } from '../../../components/lesson/LessonUI';

export const FirstNegativeWindowLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Window Queue', 'Code']}>
    <QueueVizPlayer title="First Negative Number in Every Window of Size K" description="Track indices of negative numbers in a queue; for each window, remove out-of-window indices and answer with the front." accent="green" inputKind="k" initialInput="12, -1, -7, 8, -15, 30, 16, 28; k=3" inputLabel="Array; k" buildSteps={buildFirstNegativeSteps} />
    <section className="panel rounded-3xl p-5"><SectionHeading kicker="Pattern" title="Queue of candidates" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">{[
        {t:'Store negatives',b:'When a negative element enters, enqueue its index as a candidate for future windows.'},
        {t:'Expire candidates',b:'Before answering a window, dequeue indices that are outside the window range.'},
        {t:'Answer',b:'If queue non-empty, front is first negative in window; else 0 (none).'},
        {t:'Complexity',b:'Time O(n), Space O(k).'},
      ].map(x=>(<div key={x.t} className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-slate-200">{x.t}</p><p className="mt-1 text-xs leading-5 text-slate-400">{x.b}</p></div>))}</div>
    </section>
    <div className="space-y-3"><SectionHeading kicker="Code" title="First negative in every window" /><CodeTabs snippets={{
      cpp: `vector<int> firstNegative(vector<int>& a,int k){
  queue<int> q; vector<int> res;
  for(int i=0;i<a.size();i++){
    if(a[i]<0) q.push(i);
    if(i>=k-1){
      while(!q.empty() && q.front()<=i-k) q.pop();
      res.push_back(q.empty()?0:a[q.front()]);
    }
  } return res;
}`,
      python: `from collections import deque

def first_negative(a,k):
    q=deque(); res=[]
    for i,v in enumerate(a):
        if v < 0: q.append(i)
        if i >= k-1:
            while q and q[0] <= i-k: q.popleft()
            res.append(a[q[0]] if q else 0)
    return res`,
      java: `static int[] firstNegative(int[] a,int k){
  Queue<Integer> q=new ArrayDeque<>(); int[] res=new int[a.length-k+1]; int r=0;
  for(int i=0;i<a.length;i++){
    if(a[i]<0) q.offer(i);
    if(i>=k-1){ while(!q.isEmpty() && q.peek()<=i-k) q.poll(); res[r++]=q.isEmpty()?0:a[q.peek()]; }
  } return res;
}`,
    }} /></div>
  </AutoSlideDeck>
);