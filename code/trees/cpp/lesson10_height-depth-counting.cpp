struct Stats { int size, height, leaves; };

Stats analyze(Node* root) {
  if (!root) return {0, -1, 0};
  Stats left = analyze(root->left);
  Stats right = analyze(root->right);
  return {
    1 + left.size + right.size,
    1 + max(left.height, right.height),
    left.leaves + right.leaves + (!root->left && !root->right ? 1 : 0)
  };
}
