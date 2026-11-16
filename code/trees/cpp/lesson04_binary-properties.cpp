int maxNodesAtLevel(int level) {
  return 1 << level;
}

int maxNodesInTree(int height) {
  return (1 << (height + 1)) - 1;
}

int minHeight(int n) {
  return n == 0 ? -1 : (int)floor(log2(n));
}

int maxHeight(int n) {
  return n - 1;
}
