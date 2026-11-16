def topo_dfs(n, adj):
    color = [0] * n
    order = []

    def visit(u):
        color[u] = 1
        for v in adj[u]:
            if color[v] == 1:
                return False
            if color[v] == 0 and not visit(v):
                return False
        color[u] = 2
        order.append(u)
        return True

    for u in range(n):
        if color[u] == 0 and not visit(u):
            return []
    return order[::-1]
