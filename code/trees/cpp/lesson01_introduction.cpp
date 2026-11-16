struct Node {
  int value;
  Node* left = nullptr;
  Node* right = nullptr;
  explicit Node(int v) : value(v) {}
};

int main() {
  Node* root = new Node(8);
  root->left = new Node(4);
  root->right = new Node(12);
  cout << root->value << " has children "
       << root->left->value << " and " << root->right->value;
}
