def rebalance(node):
    update(node)
    bf = balance_factor(node)
    if bf > 1 and balance_factor(node.left) >= 0:
        return rotate_right(node)
    if bf > 1:
        node.left = rotate_left(node.left)
        return rotate_right(node)
    if bf < -1 and balance_factor(node.right) <= 0:
        return rotate_left(node)
    if bf < -1:
        node.right = rotate_right(node.right)
        return rotate_left(node)
    return node

def insert(node, key):
    if node is None:
        return Node(key)
    if key < node.value:
        node.left = insert(node.left, key)
    elif key > node.value:
        node.right = insert(node.right, key)
    else:
        return node
    return rebalance(node)
