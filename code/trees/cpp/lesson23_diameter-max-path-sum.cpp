int best = 0;

int height(Node* node) {
  if (!node) return -1;
  int left = height(node->left) + 1;
  int right = height(node->right) + 1;
  best = max(best, left + right);
  return max(left, right);
}

int diameter(Node* root) {
  best = 0;
  height(root);
  return best;
}
