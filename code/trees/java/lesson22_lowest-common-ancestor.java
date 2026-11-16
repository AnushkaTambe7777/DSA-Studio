static Node lca(Node node, Node p, Node q) {
  if (node == null || node == p || node == q) return node;
  Node left = lca(node.left, p, q);
  Node right = lca(node.right, p, q);
  if (left != null && right != null) return node;
  return left != null ? left : right;
}
