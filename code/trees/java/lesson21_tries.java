class TrieNode {
  TrieNode[] next = new TrieNode[26];
  boolean terminal;
}

static void insert(TrieNode root, String word) {
  for (char ch : word.toCharArray()) {
    int i = ch - 'a';
    if (root.next[i] == null) root.next[i] = new TrieNode();
    root = root.next[i];
  }
  root.terminal = true;
}

static boolean search(TrieNode root, String word) {
  for (char ch : word.toCharArray()) {
    root = root.next[ch - 'a'];
    if (root == null) return false;
  }
  return root.terminal;
}
