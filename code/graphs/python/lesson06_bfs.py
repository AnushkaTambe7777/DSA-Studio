from collections import deque

def bfs(adj, source):
    dist = {source: 0}
    order = []
    q = deque([source])
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            if v not in dist:
                dist[v] = dist[u] + 1
                q.append(v)
    return order, dist
