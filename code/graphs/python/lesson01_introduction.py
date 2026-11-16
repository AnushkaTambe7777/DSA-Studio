adj = {c: [] for c in "ABCDEF"}

def add(u, v):
    adj[u].append(v)
    adj[v].append(u)

for u, v in [("A", "B"), ("A", "C"), ("B", "D"), ("C", "D"), ("D", "E"), ("E", "F")]:
    add(u, v)

for u in adj:
    print(u, "->", " ".join(adj[u]))
