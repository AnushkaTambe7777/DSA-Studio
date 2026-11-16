def is_full(node):
    if node is None:
        return True
    if node.left is None and node.right is None:
        return True
    if node.left is None or node.right is None:
        return False
    return is_full(node.left) and is_full(node.right)

def count_nodes(node):
    return 0 if node is None else 1 + count_nodes(node.left) + count_nodes(node.right)
