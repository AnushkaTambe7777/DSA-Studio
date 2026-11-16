Node* rotateRight(Node* y) {
  Node* x = y->left;
  Node* middle = x->right;
  x->right = y;
  y->left = middle;
  update(y);
  update(x);
  return x;
}

Node* rotateLeft(Node* x) {
  Node* y = x->right;
  Node* middle = y->left;
  y->left = x;
  x->right = middle;
  update(x);
  update(y);
  return y;
}
