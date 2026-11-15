from collections import deque

def bfs(adj, start):
    vis=set([start]); q=deque([start]); order=[]
    while q:
        u=q.popleft(); order.append(u)
        for v in adj.get(u,[]):
            if v not in vis:
                vis.add(v); q.append(v)
    return order
