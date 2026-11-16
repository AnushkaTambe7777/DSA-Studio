static List<Integer> toArray(Node root) {
  List<Integer> out = new ArrayList<>();
  Queue<Node> q = new LinkedList<>();
  if (root != null) q.add(root);
  while (!q.isEmpty()) {
    Node node = q.poll();
    if (node == null) { out.add(null); continue; }
    out.add(node.value);
    q.add(node.left);
    q.add(node.right);
  }
  while (!out.isEmpty() && out.get(out.size() - 1) == null) out.remove(out.size() - 1);
  return out;
}
