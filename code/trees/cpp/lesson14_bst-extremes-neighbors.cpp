Node* minimum(Node* node) {
  while (node && node->left) node = node->left;
  return node;
}

Node* successor(Node* root, int key) {
  Node* best = nullptr;
  while (root) {
    if (key < root->value) { best = root; root = root->left; }
    else root = root->right;
  }
  return best;
}
