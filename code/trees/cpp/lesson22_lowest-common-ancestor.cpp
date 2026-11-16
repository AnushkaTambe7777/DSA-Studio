Node* lca(Node* node, Node* p, Node* q) {
  if (!node || node == p || node == q) return node;
  Node* left = lca(node->left, p, q);
  Node* right = lca(node->right, p, q);
  if (left && right) return node;
  return left ? left : right;
}
