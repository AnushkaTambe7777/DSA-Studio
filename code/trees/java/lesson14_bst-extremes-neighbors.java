static Node minimum(Node node) {
  while (node != null && node.left != null) node = node.left;
  return node;
}

static Node successor(Node root, int key) {
  Node best = null;
  while (root != null) {
    if (key < root.value) { best = root; root = root.left; }
    else root = root.right;
  }
  return best;
}
