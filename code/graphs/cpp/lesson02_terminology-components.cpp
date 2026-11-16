vector<int> degrees(int n, vector<vector<int>>& adj) {
  vector<int> deg(n, 0);
  for (int u = 0; u < n; u++) deg[u] = adj[u].size();
  return deg;
}

int undirectedDegree(int u, vector<pair<int,int>>& edges) {
  int deg = 0;
  for (auto [a, b] : edges) {
    if (a == u) deg++;
    if (b == u) deg++;
  }
  return deg;
}
