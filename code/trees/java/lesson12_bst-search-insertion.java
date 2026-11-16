static Node search(Node root, int key) {
  while (root != null) {
    if (key == root.value) return root;
    root = key < root.value ? root.left : root.right;
  }
  return null;
}

static Node insert(Node root, int key) {
  if (root == null) return new Node(key);
  if (key < root.value) root.left = insert(root.left, key);
  else if (key > root.value) root.right = insert(root.right, key);
  return root;
}
