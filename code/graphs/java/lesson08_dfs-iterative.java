static List<Integer> dfsIterative(List<List<Integer>> adj, int source) {
  boolean[] seen = new boolean[adj.size()];
  List<Integer> order = new ArrayList<>();
  Deque<Integer> stack = new ArrayDeque<>();
  stack.push(source);
  seen[source] = true;
  while (!stack.isEmpty()) {
    int u = stack.pop();
    order.add(u);
    List<Integer> neighbors = adj.get(u);
    for (int i = neighbors.size() - 1; i >= 0; i--) {
      int v = neighbors.get(i);
      if (!seen[v]) {
        seen[v] = true;
        stack.push(v);
      }
    }
  }
  return order;
}
