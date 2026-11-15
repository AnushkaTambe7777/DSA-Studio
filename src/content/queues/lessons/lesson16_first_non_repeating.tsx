import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildFirstNonRepeatingSteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading } from '../../../components/lesson/LessonUI';

export const FirstNonRepeatingLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Stream', 'Code']}>
    <QueueVizPlayer title="First Non-Repeating Character in a Stream" description="Use a frequency map and a queue to track candidates; dequeue from front while it becomes repeating." accent="green" inputKind="stream" initialInput="aabc" inputLabel="Stream" buildSteps={buildFirstNonRepeatingSteps} />
    <section className="panel rounded-3xl p-5"><SectionHeading kicker="Algorithm" title="Stream processing with queue" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">{[
        {t:'Update state',b:'For each character, increment frequency and enqueue it as a candidate.'},
        {t:'Maintain invariant',b:'While queue front has frequency > 1, dequeue it (no longer non-repeating).'},
        {t:'Answer',b:'Current answer is queue front if non-empty, else "#" (or -1).'},
        {t:'Complexity',b:'Time O(n), Space O(alphabet/unique chars).'},
      ].map(x=>(<div key={x.t} className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-slate-200">{x.t}</p><p className="mt-1 text-xs leading-5 text-slate-400">{x.b}</p></div>))}</div>
    </section>
    <div className="space-y-3"><SectionHeading kicker="Code" title="First non-repeating in a stream" /><CodeTabs snippets={{
      cpp: `string firstNonRepeating(string s){
  vector<int> freq(26,0); queue<char> q; string out;
  for(char c: s){ freq[c-'a']++; q.push(c); while(!q.empty() && freq[q.front()-'a']>1) q.pop(); out += q.empty()? '#' : q.front(); }
  return out;
}`,
      python: `from collections import deque

def first_non_repeating(s):
    freq={}; q=deque(); out=[]
    for c in s:
        freq[c]=freq.get(c,0)+1; q.append(c)
        while q and freq[q[0]]>1: q.popleft()
        out.append(q[0] if q else '#')
    return ''.join(out)`,
      java: `static String firstNonRepeating(String s){
  int[] freq=new int[26]; Queue<Character> q=new ArrayDeque<>(); StringBuilder out=new StringBuilder();
  for(char c: s.toCharArray()){ freq[c-'a']++; q.offer(c); while(!q.isEmpty() && freq[q.peek()-'a']>1) q.poll(); out.append(q.isEmpty()? '#' : q.peek()); }
  return out.toString();
}`,
    }} /></div>
  </AutoSlideDeck>
);