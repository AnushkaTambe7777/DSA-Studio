static boolean valid(Node node, long low, long high) {
  if (node == null) return true;
  if (node.value <= low || node.value >= high) return false;
  return valid(node.left, low, node.value) && valid(node.right, node.value, high);
}

static Node build(int[] pre, int[] i, int low, int high) {
  if (i[0] >= pre.length || pre[i[0]] < low || pre[i[0]] > high) return null;
  Node root = new Node(pre[i[0]++]);
  root.left = build(pre, i, low, root.value);
  root.right = build(pre, i, root.value, high);
  return root;
}
