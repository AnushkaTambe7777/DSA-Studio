static List<Integer> bfs(Map<Integer,List<Integer>> adj,int start){
  Set<Integer> vis=new HashSet<>(); Queue<Integer> q=new ArrayDeque<>(); List<Integer> order=new ArrayList<>();
  vis.add(start); q.offer(start);
  while(!q.isEmpty()){ int u=q.poll(); order.add(u); for(int v: adj.getOrDefault(u,List.of())) if(vis.add(v)) q.offer(v); }
  return order;
}
