static int depth(Node node, int key, int d) {
  if (node == null) return -1;
  if (node.value == key) return d;
  int left = depth(node.left, key, d + 1);
  return left != -1 ? left : depth(node.right, key, d + 1);
}

static int height(Node node) {
  if (node == null) return -1;
  return 1 + Math.max(height(node.left), height(node.right));
}
