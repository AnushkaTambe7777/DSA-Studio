from collections import deque

def components(adj):
    comp = {}
    cid = 0
    for start in adj:
        if start in comp:
            continue
        comp[start] = cid
        q = deque([start])
        while q:
            u = q.popleft()
            for v in adj[u]:
                if v not in comp:
                    comp[v] = cid
                    q.append(v)
        cid += 1
    return comp, cid
