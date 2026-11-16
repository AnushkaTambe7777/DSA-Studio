static int maxNodesAtLevel(int level) {
  return 1 << level;
}

static int maxNodesInTree(int height) {
  return (1 << (height + 1)) - 1;
}

static int minHeight(int n) {
  return n == 0 ? -1 : (int) (Math.log(n) / Math.log(2));
}

static int maxHeight(int n) {
  return n - 1;
}
