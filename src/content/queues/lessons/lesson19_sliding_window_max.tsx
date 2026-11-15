import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildSlidingWindowMaxSteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading } from '../../../components/lesson/LessonUI';

export const SlidingWindowMaxLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Monotonic Deque', 'Code']}>
    <QueueVizPlayer title="Sliding Window Maximum Using Deque" description="Maintain a monotonic decreasing deque of indices to get the maximum of each window of size k in O(n)." accent="blue" inputKind="k" initialInput="1, 3, -1, -3, 5, 3, 6, 7; k=3" inputLabel="Array; k" buildSteps={buildSlidingWindowMaxSteps} />
    <section className="panel rounded-3xl p-5"><SectionHeading kicker="Pattern" title="Monotonic deque for window maximum" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">{[
        {t:'Remove out-of-window',b:'Pop indices from FRONT if they fall outside the current window (<= i-k).'},
        {t:'Maintain decreasing order',b:'Pop indices from REAR while their values are less than current value (they can never be max).'},
        {t:'Window answer',b:'FRONT index holds the maximum for the current window once i >= k-1.'},
        {t:'Complexity',b:'Time O(n), Space O(k).'},
      ].map(x=>(<div key={x.t} className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-slate-200">{x.t}</p><p className="mt-1 text-xs leading-5 text-slate-400">{x.b}</p></div>))}</div>
    </section>
    <div className="space-y-3"><SectionHeading kicker="Code" title="Sliding window maximum" /><CodeTabs snippets={{
      cpp: `vector<int> maxSlidingWindow(vector<int>& a,int k){
  deque<int> dq; vector<int> res;
  for(int i=0;i<a.size();i++){
    while(!dq.empty() && dq.front()<=i-k) dq.pop_front();
    while(!dq.empty() && a[dq.back()] < a[i]) dq.pop_back();
    dq.push_back(i);
    if(i>=k-1) res.push_back(a[dq.front()]);
  } return res;
}`,
      python: `from collections import deque

def max_sliding_window(a,k):
    dq=deque(); res=[]
    for i,v in enumerate(a):
        while dq and dq[0] <= i-k: dq.popleft()
        while dq and a[dq[-1]] < v: dq.pop()
        dq.append(i)
        if i >= k-1: res.append(a[dq[0]])
    return res`,
      java: `static int[] maxSlidingWindow(int[] a,int k){
  Deque<Integer> dq=new ArrayDeque<>(); int[] res=new int[a.length-k+1]; int r=0;
  for(int i=0;i<a.length;i++){
    while(!dq.isEmpty() && dq.peekFirst()<=i-k) dq.pollFirst();
    while(!dq.isEmpty() && a[dq.peekLast()] < a[i]) dq.pollLast();
    dq.offerLast(i);
    if(i>=k-1) res[r++]=a[dq.peekFirst()];
  } return res;
}`,
    }} /></div>
  </AutoSlideDeck>
);