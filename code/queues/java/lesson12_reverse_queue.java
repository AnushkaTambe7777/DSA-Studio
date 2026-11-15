import java.util.*;
static void reverseQueue(Queue<Integer> q){
  Deque<Integer> st = new ArrayDeque<>();
  while(!q.isEmpty()) st.push(q.poll());
  while(!st.isEmpty()) q.offer(st.pop());
}
