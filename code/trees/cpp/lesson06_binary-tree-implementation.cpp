void insertComplete(Node* root, int value) {
  if (!root) return;
  queue<Node*> q;
  q.push(root);
  while (!q.empty()) {
    Node* cur = q.front(); q.pop();
    if (!cur->left) { cur->left = new Node(value); return; }
    q.push(cur->left);
    if (!cur->right) { cur->right = new Node(value); return; }
    q.push(cur->right);
  }
}
