import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildGraphBFSSteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading } from '../../../components/lesson/LessonUI';

export const GraphBFSLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Graph BFS', 'Code']}>
    <QueueVizPlayer title="Breadth-First Search (BFS) in Graphs" description="Queue-driven traversal from a start node: visit in increasing distance order, track visited, explore neighbors level by level." accent="blue" inputKind="graph" initialInput="0:1,2;1:0,3,4;2:0,4;3:1,5;4:1,2,5;5:3,4" inputLabel="Adjacency" buildSteps={buildGraphBFSSteps} />
    <section className="panel rounded-3xl p-5"><SectionHeading kicker="Graph traversal" title="Breadth-First Search" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">{[
        {t:'Queue + visited',b:'Enqueue start, mark visited. Repeatedly dequeue current, then enqueue all unvisited neighbors.'},
        {t:'Level order',b:'BFS explores nodes in layers by distance from the source.'},
        {t:'Shortest paths',b:'In unweighted graphs, BFS finds shortest path distances (fewest edges) from source.'},
        {t:'Complexity',b:'Time O(V+E), Space O(V).'},
      ].map(x=>(<div key={x.t} className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-slate-200">{x.t}</p><p className="mt-1 text-xs leading-5 text-slate-400">{x.b}</p></div>))}</div>
    </section>
    <div className="space-y-3"><SectionHeading kicker="Code" title="BFS in graphs" /><CodeTabs snippets={{
      cpp: `vector<int> bfs(int n, vector<vector<int>>& adj, int start){
  vector<int> order, vis(n,0); queue<int> q; vis[start]=1; q.push(start);
  while(!q.empty()){ int u=q.front(); q.pop(); order.push_back(u); for(int v: adj[u]) if(!vis[v]){vis[v]=1; q.push(v);} }
  return order;
}`,
      python: `from collections import deque

def bfs(adj, start):
    vis=set([start]); q=deque([start]); order=[]
    while q:
        u=q.popleft(); order.append(u)
        for v in adj.get(u,[]):
            if v not in vis:
                vis.add(v); q.append(v)
    return order`,
      java: `static List<Integer> bfs(Map<Integer,List<Integer>> adj,int start){
  Set<Integer> vis=new HashSet<>(); Queue<Integer> q=new ArrayDeque<>(); List<Integer> order=new ArrayList<>();
  vis.add(start); q.offer(start);
  while(!q.isEmpty()){ int u=q.poll(); order.add(u); for(int v: adj.getOrDefault(u,List.of())) if(vis.add(v)) q.offer(v); }
  return order;
}`,
    }} /></div>
  </AutoSlideDeck>
);