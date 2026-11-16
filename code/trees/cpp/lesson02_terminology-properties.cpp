int depth(Node* root, int key, int d = 0) {
  if (!root) return -1;
  if (root->value == key) return d;
  int left = depth(root->left, key, d + 1);
  return left != -1 ? left : depth(root->right, key, d + 1);
}

int height(Node* root) {
  if (!root) return -1;
  return 1 + max(height(root->left), height(root->right));
}
