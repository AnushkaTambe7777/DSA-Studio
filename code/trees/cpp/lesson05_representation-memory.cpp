vector<int> toArray(Node* root) {
  vector<int> out;
  queue<Node*> q;
  if (root) q.push(root);
  while (!q.empty()) {
    Node* n = q.front(); q.pop();
    if (!n) { out.push_back(INT_MIN); continue; }
    out.push_back(n->value);
    q.push(n->left);
    q.push(n->right);
  }
  while (!out.empty() && out.back() == INT_MIN) out.pop_back();
  return out;
}
