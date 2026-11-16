bool isFull(Node* root) {
  if (!root) return true;
  if (!root->left && !root->right) return true;
  if (!root->left || !root->right) return false;
  return isFull(root->left) && isFull(root->right);
}

int countNodes(Node* root) {
  return root ? 1 + countNodes(root->left) + countNodes(root->right) : 0;
}

bool isPerfect(Node* root, int depth = 0, int leafDepth = -1) {
  if (!root) return true;
  if (!root->left && !root->right) {
    if (leafDepth == -1) leafDepth = depth;
    return depth == leafDepth;
  }
  return isPerfect(root->left, depth + 1, leafDepth) &&
         isPerfect(root->right, depth + 1, leafDepth);
}
