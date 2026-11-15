int orangesRotting(vector<vector<int>>& g){
  int R=g.size(),C=g[0].size(),fresh=0,mins=0; queue<pair<int,int>> q;
  for(int r=0;r<R;r++) for(int c=0;c<C;c++){ if(g[r][c]==2) q.push({r,c}); else if(g[r][c]==1) fresh++; }
  int dirs[4][2]={{1,0},{-1,0},{0,1},{0,-1}};
  while(!q.empty() && fresh){ int sz=q.size(); mins++; while(sz--){ auto [r,c]=q.front(); q.pop(); for(auto& d:dirs){int nr=r+d[0],nc=c+d[1]; if(nr>=0&&nr<R&&nc>=0&&nc<C&&g[nr][nc]==1){g[nr][nc]=2; fresh--; q.push({nr,nc});}}} }
  return fresh? -1 : mins;
}
