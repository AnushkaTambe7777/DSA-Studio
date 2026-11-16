struct Fenwick {
  vector<int> tree;
  Fenwick(vector<int>& a) : tree(a.size() + 1, 0) {
    for (int i = 0; i < (int)a.size(); i++) add(i, a[i]);
  }
  void add(int index, int delta) {
    for (int i = index + 1; i < (int)tree.size(); i += i & -i) tree[i] += delta;
  }
  int prefix(int index) {
    int sum = 0;
    for (int i = index + 1; i > 0; i -= i & -i) sum += tree[i];
    return sum;
  }
};
