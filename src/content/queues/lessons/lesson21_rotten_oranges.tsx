import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildRottenOrangesSteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading } from '../../../components/lesson/LessonUI';

export const RottenOrangesLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Multi-source BFS', 'Code']}>
    <QueueVizPlayer title="Rotten Oranges — Multi-Source BFS" description="Enqueue all initially rotten oranges and perform simultaneous BFS over the grid to compute minimum minutes." accent="orange" inputKind="grid" initialInput="[[2,1,1],[1,1,0],[0,1,1]]" inputLabel="Grid" buildSteps={buildRottenOrangesSteps} />
    <section className="panel rounded-3xl p-5"><SectionHeading kicker="BFS on Grid" title="Multi-source breadth-first spread" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">{[
        {t:'Multi-source start',b:'Push all rotten cells (value 2) into queue at time 0.'},
        {t:'Level expansion',b:'Each minute, rot adjacent fresh oranges (4 directions) and enqueue them with time+1.'},
        {t:'Termination',b:'If fresh count becomes 0, answer is minutes elapsed; if queue empties with fresh left, return -1.'},
        {t:'Complexity',b:'Time O(R*C), Space O(R*C).'},
      ].map(x=>(<div key={x.t} className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-slate-200">{x.t}</p><p className="mt-1 text-xs leading-5 text-slate-400">{x.b}</p></div>))}</div>
    </section>
    <div className="space-y-3"><SectionHeading kicker="Code" title="Rotten oranges" /><CodeTabs snippets={{
      cpp: `int orangesRotting(vector<vector<int>>& g){
  int R=g.size(),C=g[0].size(),fresh=0,mins=0; queue<pair<int,int>> q;
  for(int r=0;r<R;r++) for(int c=0;c<C;c++){ if(g[r][c]==2) q.push({r,c}); else if(g[r][c]==1) fresh++; }
  int dirs[4][2]={{1,0},{-1,0},{0,1},{0,-1}};
  while(!q.empty() && fresh){ int sz=q.size(); mins++; while(sz--){ auto [r,c]=q.front(); q.pop(); for(auto& d:dirs){int nr=r+d[0],nc=c+d[1]; if(nr>=0&&nr<R&&nc>=0&&nc<C&&g[nr][nc]==1){g[nr][nc]=2; fresh--; q.push({nr,nc});}}} }
  return fresh? -1 : mins;
}`,
      python: `from collections import deque

def oranges_rotting(grid):
    R,C=len(grid),len(grid[0]); q=deque(); fresh=0
    for r in range(R):
        for c in range(C):
            if grid[r][c]==2: q.append((r,c,0))
            elif grid[r][c]==1: fresh+=1
    mins=0; dirs=[(1,0),(-1,0),(0,1),(0,-1)]
    while q:
        r,c,t=q.popleft(); mins=max(mins,t)
        for dr,dc in dirs:
            nr,nc=r+dr,c+dc
            if 0<=nr<R and 0<=nc<C and grid[nr][nc]==1:
                grid[nr][nc]=2; fresh-=1; q.append((nr,nc,t+1))
    return mins if fresh==0 else -1`,
      java: `static int orangesRotting(int[][] g){
  int R=g.length,C=g[0].length,fresh=0,mins=0; Queue<int[]> q=new ArrayDeque<>();
  for(int r=0;r<R;r++) for(int c=0;c<C;c++){ if(g[r][c]==2) q.offer(new int[]{r,c}); else if(g[r][c]==1) fresh++; }
  int[][] dirs={{1,0},{-1,0},{0,1},{0,-1}};
  while(!q.isEmpty() && fresh>0){ int sz=q.size(); mins++; for(int i=0;i<sz;i++){ int[] cur=q.poll(); for(int[] d:dirs){int nr=cur[0]+d[0],nc=cur[1]+d[1]; if(nr>=0&&nr<R&&nc>=0&&nc<C&&g[nr][nc]==1){g[nr][nc]=2; fresh--; q.offer(new int[]{nr,nc});}}} }
  return fresh==0?mins:-1;
}`,
    }} /></div>
  </AutoSlideDeck>
);