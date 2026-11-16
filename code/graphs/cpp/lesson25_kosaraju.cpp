void dfs1(int u, vector<vector<int>>& adj, vector<bool>& seen, vector<int>& order) {
  seen[u] = true;
  for (int v : adj[u]) if (!seen[v]) dfs1(v, adj, seen, order);
  order.push_back(u);
}

void dfs2(int u, vector<vector<int>>& rev, vector<bool>& seen, vector<int>& comp) {
  seen[u] = true;
  comp.push_back(u);
  for (int v : rev[u]) if (!seen[v]) dfs2(v, rev, seen, comp);
}

vector<vector<int>> kosaraju(int n, vector<vector<int>>& adj) {
  vector<bool> seen(n, false);
  vector<int> order;
  for (int u = 0; u < n; u++) if (!seen[u]) dfs1(u, adj, seen, order);
  vector<vector<int>> rev(n);
  for (int u = 0; u < n; u++) for (int v : adj[u]) rev[v].push_back(u);
  fill(seen.begin(), seen.end(), false);
  vector<vector<int>> comps;
  for (int i = n - 1; i >= 0; i--) {
    int u = order[i];
    if (!seen[u]) {
      vector<int> comp;
      dfs2(u, rev, seen, comp);
      comps.push_back(comp);
    }
  }
  return comps;
}
