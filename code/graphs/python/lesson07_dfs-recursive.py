def dfs(adj, u, seen, order, disc, fin, timer):
    seen.add(u)
    timer[0] += 1
    disc[u] = timer[0]
    order.append(u)
    for v in adj[u]:
        if v not in seen:
            dfs(adj, v, seen, order, disc, fin, timer)
    timer[0] += 1
    fin[u] = timer[0]
