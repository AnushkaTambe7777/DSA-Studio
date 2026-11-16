def kosaraju(n, adj):
    seen = [False] * n
    order = []

    def dfs1(u):
        seen[u] = True
        for v in adj[u]:
            if not seen[v]:
                dfs1(v)
        order.append(u)

    for u in range(n):
        if not seen[u]:
            dfs1(u)

    rev = [[] for _ in range(n)]
    for u in range(n):
        for v in adj[u]:
            rev[v].append(u)

    seen = [False] * n
    comps = []

    def dfs2(u, comp):
        seen[u] = True
        comp.append(u)
        for v in rev[u]:
            if not seen[v]:
                dfs2(v, comp)

    for u in reversed(order):
        if not seen[u]:
            comp = []
            dfs2(u, comp)
            comps.append(comp)
    return comps
