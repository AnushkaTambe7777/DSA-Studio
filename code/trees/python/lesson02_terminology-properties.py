def depth(node, key, d=0):
    if node is None:
        return -1
    if node.value == key:
        return d
    found = depth(node.left, key, d + 1)
    return found if found != -1 else depth(node.right, key, d + 1)

def height(node):
    if node is None:
        return -1
    return 1 + max(height(node.left), height(node.right))
