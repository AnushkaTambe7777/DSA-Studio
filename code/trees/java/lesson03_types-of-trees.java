static boolean isFull(Node node) {
  if (node == null) return true;
  if (node.left == null && node.right == null) return true;
  if (node.left == null || node.right == null) return false;
  return isFull(node.left) && isFull(node.right);
}

static int countNodes(Node node) {
  return node == null ? 0 : 1 + countNodes(node.left) + countNodes(node.right);
}
