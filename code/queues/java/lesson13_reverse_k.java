static void reverseFirstK(Queue<Integer> q,int k){
  if(k<=0||k>q.size()) return;
  Deque<Integer> st=new ArrayDeque<>();
  for(int i=0;i<k;i++) st.push(q.poll());
  while(!st.isEmpty()) q.offer(st.pop());
  for(int i=0;i<q.size()-k;i++) q.offer(q.poll());
}
