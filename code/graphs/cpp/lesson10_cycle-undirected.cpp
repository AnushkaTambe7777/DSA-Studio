bool dfsCycle(int u, int parent, vector<vector<int>>& adj, vector<bool>& seen) {
  seen[u] = true;
  for (int v : adj[u]) {
    if (!seen[v]) {
      if (dfsCycle(v, u, adj, seen)) return true;
    } else if (v != parent) {
      return true;
    }
  }
  return false;
}

bool hasCycle(vector<vector<int>>& adj) {
  vector<bool> seen(adj.size(), false);
  for (int u = 0; u < (int)adj.size(); u++) {
    if (!seen[u] && dfsCycle(u, -1, adj, seen)) return true;
  }
  return false;
}
