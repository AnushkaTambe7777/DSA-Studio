static void interleave(Queue<Integer> q){
  int half=q.size()/2; Queue<Integer> first=new ArrayDeque<>();
  for(int i=0;i<half;i++) first.offer(q.poll());
  while(!first.isEmpty()){ q.offer(first.poll()); q.offer(q.poll()); }
}
