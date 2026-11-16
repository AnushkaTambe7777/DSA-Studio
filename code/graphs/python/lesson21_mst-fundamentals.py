class DSU:
    def __init__(self, n):
        self.p = list(range(n))
    def find(self, x):
        while self.p[x] != x:
            self.p[x] = self.p[self.p[x]]
            x = self.p[x]
        return x
    def union(self, a, b):
        a, b = self.find(a), self.find(b)
        if a == b:
            return False
        self.p[b] = a
        return True

def is_spanning_tree(n, edges):
    dsu = DSU(n)
    used = 0
    for u, v, w in edges:
        if dsu.union(u, v):
            used += 1
    return used == n - 1
