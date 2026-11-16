from collections import deque

def to_array(root):
    out = []
    q = deque([root] if root else [])
    while q:
        node = q.popleft()
        if node is None:
            out.append(None)
            continue
        out.append(node.value)
        q.append(node.left)
        q.append(node.right)
    while out and out[-1] is None:
        out.pop()
    return out
