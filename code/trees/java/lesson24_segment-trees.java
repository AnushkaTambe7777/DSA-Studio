static int[] tree;

static void build(int[] a, int node, int lo, int hi) {
  if (lo == hi) { tree[node] = a[lo]; return; }
  int mid = (lo + hi) / 2;
  build(a, 2 * node, lo, mid);
  build(a, 2 * node + 1, mid + 1, hi);
  tree[node] = tree[2 * node] + tree[2 * node + 1];
}

static int query(int node, int lo, int hi, int l, int r) {
  if (r < lo || hi < l) return 0;
  if (l <= lo && hi <= r) return tree[node];
  int mid = (lo + hi) / 2;
  return query(2 * node, lo, mid, l, r) + query(2 * node + 1, mid + 1, hi, l, r);
}
