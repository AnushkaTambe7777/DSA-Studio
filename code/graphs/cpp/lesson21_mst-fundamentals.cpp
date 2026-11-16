struct DSU {
  vector<int> p, r;
  DSU(int n) : p(n), r(n, 0) { iota(p.begin(), p.end(), 0); }
  int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }
  bool unite(int a, int b) {
    a = find(a); b = find(b);
    if (a == b) return false;
    if (r[a] < r[b]) swap(a, b);
    p[b] = a; if (r[a] == r[b]) r[a]++;
    return true;
  }
};

bool isSpanningTree(int n, vector<array<int,3>>& edges) {
  DSU dsu(n);
  int used = 0, weight = 0;
  for (auto& e : edges) {
    if (dsu.unite(e[0], e[1])) { used++; weight += e[2]; }
  }
  return used == n - 1;
}
