adj = {}

def add_directed(u, v, w):
    adj.setdefault(u, []).append((v, w))

def add_undirected(u, v, w):
    add_directed(u, v, w)
    add_directed(v, u, w)

add_directed("A", "B", 4)
add_undirected("C", "D", 2)
