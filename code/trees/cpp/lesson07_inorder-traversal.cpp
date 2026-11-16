void inorder(Node* root) {
  if (!root) return;
  inorder(root->left);
  cout << root->value << ' ';
  inorder(root->right);
}

vector<int> inorderIterative(Node* root) {
  vector<int> out;
  stack<Node*> st;
  Node* cur = root;
  while (cur || !st.empty()) {
    while (cur) { st.push(cur); cur = cur->left; }
    cur = st.top(); st.pop();
    out.push_back(cur->value);
    cur = cur->right;
  }
  return out;
}
