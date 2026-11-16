from collections import deque

def dag_shortest(n, adj, source):
    indeg = [0] * n
    for u in range(n):
        for v, w in adj[u]:
            indeg[v] += 1
    q = deque(u for u in range(n) if indeg[u] == 0)
    topo = []
    while q:
        u = q.popleft()
        topo.append(u)
        for v, w in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    dist = [float("inf")] * n
    dist[source] = 0
    for u in topo:
        for v, w in adj[u]:
            dist[v] = min(dist[v], dist[u] + w)
    return dist
