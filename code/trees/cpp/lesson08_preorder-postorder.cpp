void preorder(Node* root, vector<int>& out) {
  if (!root) return;
  out.push_back(root->value);
  preorder(root->left, out);
  preorder(root->right, out);
}

void postorder(Node* root, vector<int>& out) {
  if (!root) return;
  postorder(root->left, out);
  postorder(root->right, out);
  out.push_back(root->value);
}
