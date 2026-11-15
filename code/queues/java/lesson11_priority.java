import java.util.*;
PriorityQueue<Integer> pq = new PriorityQueue<>(Collections.reverseOrder());
pq.offer(30); pq.offer(10); pq.offer(50);
int top = pq.poll(); // 50
