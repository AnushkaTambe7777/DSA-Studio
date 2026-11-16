struct TrieNode {
  TrieNode* next[26] = {};
  bool terminal = false;
};

void insert(TrieNode* root, const string& word) {
  for (char ch : word) {
    int i = ch - 'a';
    if (!root->next[i]) root->next[i] = new TrieNode();
    root = root->next[i];
  }
  root->terminal = true;
}

bool search(TrieNode* root, const string& word) {
  for (char ch : word) {
    root = root->next[ch - 'a'];
    if (!root) return false;
  }
  return root->terminal;
}
