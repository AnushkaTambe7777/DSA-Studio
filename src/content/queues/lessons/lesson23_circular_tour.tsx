import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildCircularTourSteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading } from '../../../components/lesson/LessonUI';

export const CircularTourLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Circular Tour', 'Code']}>
    <QueueVizPlayer title="Circular Tour / Gas Station Problem" description="Traverse stations in a circular route tracking tank and deficit to find a valid starting station (or -1)." accent="green" inputKind="gas" initialInput="gas=1,2,3,4,5; cost=3,4,5,1,2" inputLabel="gas/cost" buildSteps={buildCircularTourSteps} />
    <section className="panel rounded-3xl p-5"><SectionHeading kicker="Pattern" title="Gas station / circular tour" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">{[
        {t:'Local feasibility',b:'Accumulate tank += gas[i]-cost[i] while traversing. If tank drops below 0, current start cannot work.'},
        {t:'Reset start',b:'On failure, add tank to deficit, set start = i+1, reset tank to 0 and continue.'},
        {t:'Global feasibility',b:'If total gas >= total cost (tank+deficit >= 0), answer is start; otherwise -1.'},
        {t:'Complexity',b:'Time O(n), Space O(1).'},
      ].map(x=>(<div key={x.t} className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-slate-200">{x.t}</p><p className="mt-1 text-xs leading-5 text-slate-400">{x.b}</p></div>))}</div>
    </section>
    <div className="space-y-3"><SectionHeading kicker="Code" title="Circular tour / gas station" /><CodeTabs snippets={{
      cpp: `int canCompleteCircuit(vector<int>& gas, vector<int>& cost){
  int start=0,tank=0,deficit=0,n=gas.size();
  for(int i=0;i<n;i++){ tank += gas[i]-cost[i]; if(tank<0){ deficit += tank; start=i+1; tank=0; } }
  return (tank+deficit>=0)? start : -1;
}`,
      python: `def can_complete_circuit(gas,cost):
    start=tank=deficit=0
    for i,(g,c) in enumerate(zip(gas,cost)):
        tank += g-c
        if tank < 0:
            deficit += tank; start = i+1; tank = 0
    return start if tank+deficit >= 0 else -1`,
      java: `static int canCompleteCircuit(int[] gas,int[] cost){
  int start=0,tank=0,deficit=0,n=gas.length;
  for(int i=0;i<n;i++){ tank += gas[i]-cost[i]; if(tank<0){ deficit += tank; start=i+1; tank=0; } }
  return (tank+deficit>=0)? start : -1;
}`,
    }} /></div>
  </AutoSlideDeck>
);