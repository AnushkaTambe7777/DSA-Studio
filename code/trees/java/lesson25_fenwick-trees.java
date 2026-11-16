class Fenwick {
  int[] tree;
  Fenwick(int[] values) {
    tree = new int[values.length + 1];
    for (int i = 0; i < values.length; i++) add(i, values[i]);
  }
  void add(int index, int delta) {
    for (int i = index + 1; i < tree.length; i += i & -i) tree[i] += delta;
  }
  int prefix(int index) {
    int sum = 0;
    for (int i = index + 1; i > 0; i -= i & -i) sum += tree[i];
    return sum;
  }
}
