def dfs_iterative(adj, source):
    seen = {source}
    order = []
    stack = [source]
    while stack:
        u = stack.pop()
        order.append(u)
        for v in reversed(adj[u]):
            if v not in seen:
                seen.add(v)
                stack.append(v)
    return order
