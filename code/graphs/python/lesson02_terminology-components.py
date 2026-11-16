def degrees(adj):
    return {u: len(neighbors) for u, neighbors in adj.items()}

def undirected_degree(u, edges):
    total = 0
    for a, b in edges:
        if a == u:
            total += 1
        if b == u:
            total += 1
    return total
