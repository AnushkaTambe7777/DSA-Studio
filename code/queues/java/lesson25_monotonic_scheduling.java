// Monotonic decreasing deque
Deque<Integer> dq = new ArrayDeque<>();
void push(int x){ while(!dq.isEmpty() && dq.peekLast() < x) dq.pollLast(); dq.offerLast(x); }
// Priority-based scheduling
PriorityQueue<int[]> pq = new PriorityQueue<>((a,b)->b[0]-a[0]); // {priority,id}
pq.offer(new int[]{5,1}); pq.offer(new int[]{2,2}); int[] top = pq.poll();
