vector<int> dfsIterative(vector<vector<int>>& adj, int source) {
  vector<bool> seen(adj.size(), false);
  vector<int> order;
  stack<int> st;
  st.push(source);
  seen[source] = true;
  while (!st.empty()) {
    int u = st.top(); st.pop();
    order.push_back(u);
    for (auto it = adj[u].rbegin(); it != adj[u].rend(); ++it) {
      int v = *it;
      if (!seen[v]) {
        seen[v] = true;
        st.push(v);
      }
    }
  }
  return order;
}
