def minimum(node):
    while node and node.left:
        node = node.left
    return node

def successor(root, key):
    best = None
    while root:
        if key < root.value:
            best = root
            root = root.left
        else:
            root = root.right
    return best
