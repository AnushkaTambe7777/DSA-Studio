static int height(Node node) {
  return node == null ? -1 : node.height;
}

static void update(Node node) {
  node.height = 1 + Math.max(height(node.left), height(node.right));
}

static int balanceFactor(Node node) {
  return node == null ? 0 : height(node.left) - height(node.right);
}
