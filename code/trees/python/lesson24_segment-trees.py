def build(a):
    tree = [0] * (4 * len(a))
    def go(node, lo, hi):
        if lo == hi:
            tree[node] = a[lo]
            return
        mid = (lo + hi) // 2
        go(2 * node, lo, mid)
        go(2 * node + 1, mid + 1, hi)
        tree[node] = tree[2 * node] + tree[2 * node + 1]
    if a:
        go(1, 0, len(a) - 1)
    return tree

def query(tree, node, lo, hi, l, r):
    if r < lo or hi < l:
        return 0
    if l <= lo and hi <= r:
        return tree[node]
    mid = (lo + hi) // 2
    return query(tree, 2 * node, lo, mid, l, r) + query(tree, 2 * node + 1, mid + 1, hi, l, r)
