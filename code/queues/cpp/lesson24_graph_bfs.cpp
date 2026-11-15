vector<int> bfs(int n, vector<vector<int>>& adj, int start){
  vector<int> order, vis(n,0); queue<int> q; vis[start]=1; q.push(start);
  while(!q.empty()){ int u=q.front(); q.pop(); order.push_back(u); for(int v: adj[u]) if(!vis[v]){vis[v]=1; q.push(v);} }
  return order;
}
