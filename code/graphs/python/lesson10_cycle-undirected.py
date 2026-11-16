def dfs_cycle(u, parent, adj, seen):
    seen.add(u)
    for v in adj[u]:
        if v not in seen:
            if dfs_cycle(v, u, adj, seen):
                return True
        elif v != parent:
            return True
    return False

def has_cycle(adj):
    seen = set()
    for u in adj:
        if u not in seen and dfs_cycle(u, None, adj, seen):
            return True
    return False
