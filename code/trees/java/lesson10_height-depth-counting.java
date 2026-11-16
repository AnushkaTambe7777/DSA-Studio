record Stats(int size, int height, int leaves) {}

static Stats analyze(Node node) {
  if (node == null) return new Stats(0, -1, 0);
  Stats left = analyze(node.left);
  Stats right = analyze(node.right);
  int leaves = left.leaves() + right.leaves() + (node.left == null && node.right == null ? 1 : 0);
  return new Stats(1 + left.size() + right.size(), 1 + Math.max(left.height(), right.height()), leaves);
}
