vector<int> components(vector<vector<int>>& adj) {
  int n = adj.size(), cid = 0;
  vector<int> comp(n, -1);
  for (int s = 0; s < n; s++) {
    if (comp[s] != -1) continue;
    queue<int> q; q.push(s); comp[s] = cid;
    while (!q.empty()) {
      int u = q.front(); q.pop();
      for (int v : adj[u]) {
        if (comp[v] == -1) { comp[v] = cid; q.push(v); }
      }
    }
    cid++;
  }
  return comp;
}
