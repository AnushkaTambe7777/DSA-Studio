vector<vector<int>> levelOrder(Node* root) {
  vector<vector<int>> levels;
  if (!root) return levels;
  queue<Node*> q;
  q.push(root);
  while (!q.empty()) {
    int size = q.size();
    vector<int> level;
    for (int i = 0; i < size; i++) {
      Node* cur = q.front(); q.pop();
      level.push_back(cur->value);
      if (cur->left) q.push(cur->left);
      if (cur->right) q.push(cur->right);
    }
    levels.push_back(level);
  }
  return levels;
}
