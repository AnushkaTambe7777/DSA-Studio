int timer = 0;
vector<int> disc, low;
vector<bool> isArt;
vector<pair<int,int>> bridges;

void dfs(int u, int parent, vector<vector<int>>& adj) {
  disc[u] = low[u] = ++timer;
  int children = 0;
  for (int v : adj[u]) {
    if (v == parent) continue;
    if (disc[v]) {
      low[u] = min(low[u], disc[v]);
    } else {
      dfs(v, u, adj);
      low[u] = min(low[u], low[v]);
      children++;
      if (low[v] > disc[u]) bridges.push_back({u, v});
      if (parent != -1 && low[v] >= disc[u]) isArt[u] = true;
    }
  }
  if (parent == -1 && children > 1) isArt[u] = true;
}
