import heapq
pq = []
for v in [30,10,50,20,40]:
    heapq.heappush(pq, -v)  # max-heap via negation
top = -heapq.heappop(pq)    # 50
