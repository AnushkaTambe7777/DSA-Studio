static Node rebalance(Node node) {
  update(node);
  int bf = balanceFactor(node);
  if (bf > 1 && balanceFactor(node.left) >= 0) return rotateRight(node);
  if (bf > 1) { node.left = rotateLeft(node.left); return rotateRight(node); }
  if (bf < -1 && balanceFactor(node.right) <= 0) return rotateLeft(node);
  if (bf < -1) { node.right = rotateRight(node.right); return rotateLeft(node); }
  return node;
}

static Node insert(Node node, int key) {
  if (node == null) return new Node(key);
  if (key < node.value) node.left = insert(node.left, key);
  else if (key > node.value) node.right = insert(node.right, key);
  else return node;
  return rebalance(node);
}
