def dfs_color(u, adj, color):
    color[u] = 1
    for v in adj[u]:
        if color[v] == 1:
            return True
        if color[v] == 0 and dfs_color(v, adj, color):
            return True
    color[u] = 2
    return False

def has_directed_cycle(adj):
    color = {u: 0 for u in adj}
    return any(color[u] == 0 and dfs_color(u, adj, color) for u in adj)
