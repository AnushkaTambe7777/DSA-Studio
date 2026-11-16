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

int kruskal(int n, vector<array<int,3>>& edges) {
  sort(edges.begin(), edges.end(), [](auto& a, auto& b) { return a[2] < b[2]; });
  DSU dsu(n);
  int total = 0, used = 0;
  for (auto& e : edges) {
    if (dsu.unite(e[0], e[1])) { total += e[2]; used++; }
    if (used == n - 1) break;
  }
  return used == n - 1 ? total : -1;
}
