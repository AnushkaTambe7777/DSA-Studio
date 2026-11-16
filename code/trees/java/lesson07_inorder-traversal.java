static void inorder(Node node, List<Integer> out) {
  if (node == null) return;
  inorder(node.left, out);
  out.add(node.value);
  inorder(node.right, out);
}

static List<Integer> inorderIterative(Node root) {
  List<Integer> out = new ArrayList<>();
  Deque<Node> stack = new ArrayDeque<>();
  Node cur = root;
  while (cur != null || !stack.isEmpty()) {
    while (cur != null) { stack.push(cur); cur = cur.left; }
    cur = stack.pop();
    out.add(cur.value);
    cur = cur.right;
  }
  return out;
}
