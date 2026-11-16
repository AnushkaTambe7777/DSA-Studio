bool isValidBst(Node* node, long long low, long long high) {
  if (!node) return true;
  if (node->value <= low || node->value >= high) return false;
  return isValidBst(node->left, low, node->value) &&
         isValidBst(node->right, node->value, high);
}

bool isValidBst(Node* root) {
  return isValidBst(root, LLONG_MIN, LLONG_MAX);
}
