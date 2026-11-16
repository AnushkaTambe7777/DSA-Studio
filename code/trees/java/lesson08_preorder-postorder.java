static void preorder(Node node, List<Integer> out) {
  if (node == null) return;
  out.add(node.value);
  preorder(node.left, out);
  preorder(node.right, out);
}

static void postorder(Node node, List<Integer> out) {
  if (node == null) return;
  postorder(node.left, out);
  postorder(node.right, out);
  out.add(node.value);
}
