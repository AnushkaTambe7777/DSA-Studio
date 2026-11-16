import heapq

def prim(adj, start):
    key = {u: float("inf") for u in adj}
    key[start] = 0
    in_mst = set()
    total = 0
    pq = [(0, start)]
    while pq:
        w, u = heapq.heappop(pq)
        if u in in_mst:
            continue
        in_mst.add(u)
        total += w
        for v, wt in adj[u]:
            if v not in in_mst and wt < key[v]:
                key[v] = wt
                heapq.heappush(pq, (wt, v))
    return total if len(in_mst) == len(adj) else -1
