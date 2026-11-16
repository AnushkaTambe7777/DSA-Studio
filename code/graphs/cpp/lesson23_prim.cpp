int prim(int n, vector<vector<pair<int,int>>>& adj, int start) {
  const int INF = 1e9;
  vector<int> key(n, INF);
  vector<bool> inMST(n, false);
  priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
  key[start] = 0; pq.push({0, start});
  int total = 0, used = 0;
  while (!pq.empty()) {
    auto [w, u] = pq.top(); pq.pop();
    if (inMST[u]) continue;
    inMST[u] = true; total += w; used++;
    for (auto [v, wt] : adj[u]) {
      if (!inMST[v] && wt < key[v]) {
        key[v] = wt;
        pq.push({wt, v});
      }
    }
  }
  return used == n ? total : -1;
}
