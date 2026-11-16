def find_critical(n, adj):
    disc = [0] * n
    low = [0] * n
    is_art = [False] * n
    bridges = []
    timer = [0]

    def dfs(u, parent):
        timer[0] += 1
        disc[u] = low[u] = timer[0]
        children = 0
        for v in adj[u]:
            if v == parent:
                continue
            if disc[v]:
                low[u] = min(low[u], disc[v])
            else:
                dfs(v, u)
                low[u] = min(low[u], low[v])
                children += 1
                if low[v] > disc[u]:
                    bridges.append((u, v))
                if parent != -1 and low[v] >= disc[u]:
                    is_art[u] = True
        if parent == -1 and children > 1:
            is_art[u] = True

    for u in range(n):
        if not disc[u]:
            dfs(u, -1)
    return bridges, is_art
