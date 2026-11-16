static boolean isValidBst(Node node, long low, long high) {
  if (node == null) return true;
  if (node.value <= low || node.value >= high) return false;
  return isValidBst(node.left, low, node.value) &&
         isValidBst(node.right, node.value, high);
}

static boolean isValidBst(Node root) {
  return isValidBst(root, Long.MIN_VALUE, Long.MAX_VALUE);
}
