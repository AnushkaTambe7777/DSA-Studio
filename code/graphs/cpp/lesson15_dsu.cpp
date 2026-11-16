struct DSU {
  vector<int> parent, rank;
  DSU(int n) : parent(n), rank(n, 0) { iota(parent.begin(), parent.end(), 0); }
  int find(int x) {
    if (parent[x] != x) parent[x] = find(parent[x]);
    return parent[x];
  }
  bool unite(int a, int b) {
    a = find(a); b = find(b);
    if (a == b) return false;
    if (rank[a] < rank[b]) swap(a, b);
    parent[b] = a;
    if (rank[a] == rank[b]) rank[a]++;
    return true;
  }
};
