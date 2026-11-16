int n = 5;
vector<vector<pair<int,int>>> adj(n);
vector<vector<int>> matrix(n, vector<int>(n, 0));
vector<tuple<int,int,int>> edges;

void add(int u, int v, int w) {
  adj[u].push_back({v, w});
  adj[v].push_back({u, w});
  matrix[u][v] = matrix[v][u] = w;
  edges.push_back({u, v, w});
}

bool hasEdge(int u, int v) {
  return matrix[u][v] != 0;
}
