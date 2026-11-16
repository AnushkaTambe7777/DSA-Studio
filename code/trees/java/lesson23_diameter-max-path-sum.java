static int best;

static int height(Node node) {
  if (node == null) return -1;
  int left = height(node.left) + 1;
  int right = height(node.right) + 1;
  best = Math.max(best, left + right);
  return Math.max(left, right);
}

static int diameter(Node root) {
  best = 0;
  height(root);
  return best;
}
