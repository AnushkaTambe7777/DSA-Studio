static List<List<Integer>> levelOrder(Node root) {
  List<List<Integer>> levels = new ArrayList<>();
  if (root == null) return levels;
  Queue<Node> q = new LinkedList<>();
  q.add(root);
  while (!q.isEmpty()) {
    int size = q.size();
    List<Integer> level = new ArrayList<>();
    for (int i = 0; i < size; i++) {
      Node cur = q.poll();
      level.add(cur.value);
      if (cur.left != null) q.add(cur.left);
      if (cur.right != null) q.add(cur.right);
    }
    levels.add(level);
  }
  return levels;
}
