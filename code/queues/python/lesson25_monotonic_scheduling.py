from collections import deque
import heapq
# Monotonic decreasing deque
dq = deque()
def push(x):
    while dq and dq[-1] < x: dq.pop()
    dq.append(x)
# Priority-based scheduling (max priority)
pq = []
for pr, tid in [(5,1),(2,2),(6,3)]: heapq.heappush(pq, (-pr, tid))
pr, tid = heapq.heappop(pq); pr = -pr
