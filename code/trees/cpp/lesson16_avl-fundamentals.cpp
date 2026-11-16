int height(Node* node) {
  return node ? node->height : -1;
}

void update(Node* node) {
  node->height = 1 + max(height(node->left), height(node->right));
}

int balanceFactor(Node* node) {
  return node ? height(node->left) - height(node->right) : 0;
}
