vector<int> order;
vector<int> disc, fin;
int timer = 0;

void dfs(int u, vector<vector<int>>& adj, vector<bool>& seen) {
  seen[u] = true;
  disc[u] = ++timer;
  order.push_back(u);
  for (int v : adj[u]) {
    if (!seen[v]) dfs(v, adj, seen);
  }
  fin[u] = ++timer;
}
