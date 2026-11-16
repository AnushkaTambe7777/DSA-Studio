def density(n, m, directed=False):
    possible = n * (n - 1) if directed else n * (n - 1) / 2
    return 0 if possible == 0 else m / possible

def handshake(deg, m):
    return sum(deg) == 2 * m

def traversal_cost(n, m, matrix=False):
    return n * n if matrix else n + m
