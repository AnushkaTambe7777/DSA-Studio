from collections import defaultdict

adj = defaultdict(list)
matrix = [[0] * 5 for _ in range(5)]
edges = []

def add(u, v, w):
    adj[u].append((v, w))
    adj[v].append((u, w))
    matrix[u][v] = matrix[v][u] = w
    edges.append((u, v, w))

def has_edge(u, v):
    return matrix[u][v] != 0
