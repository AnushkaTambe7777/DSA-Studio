static void insertComplete(Node root, int value) {
  Queue<Node> q = new LinkedList<>();
  q.add(root);
  while (!q.isEmpty()) {
    Node cur = q.poll();
    if (cur.left == null) { cur.left = new Node(value); return; }
    q.add(cur.left);
    if (cur.right == null) { cur.right = new Node(value); return; }
    q.add(cur.right);
  }
}
