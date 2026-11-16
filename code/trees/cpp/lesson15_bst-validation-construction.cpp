bool valid(Node* node, long long low, long long high) {
  if (!node) return true;
  if (node->value <= low || node->value >= high) return false;
  return valid(node->left, low, node->value) &&
         valid(node->right, node->value, high);
}

Node* buildPreorder(vector<int>& pre, int& i, int low, int high) {
  if (i >= pre.size() || pre[i] < low || pre[i] > high) return nullptr;
  Node* root = new Node(pre[i++]);
  root->left = buildPreorder(pre, i, low, root->value);
  root->right = buildPreorder(pre, i, root->value, high);
  return root;
}
