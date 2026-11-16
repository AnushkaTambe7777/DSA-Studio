static Node erase(Node root, int key) {
  if (root == null) return null;
  if (key < root.value) root.left = erase(root.left, key);
  else if (key > root.value) root.right = erase(root.right, key);
  else {
    if (root.left == null) return root.right;
    if (root.right == null) return root.left;
    Node succ = root.right;
    while (succ.left != null) succ = succ.left;
    root.value = succ.value;
    root.right = erase(root.right, succ.value);
  }
  return root;
}
