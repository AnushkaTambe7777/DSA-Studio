def valid(node, low=float("-inf"), high=float("inf")):
    if node is None:
        return True
    if not (low < node.value < high):
        return False
    return valid(node.left, low, node.value) and valid(node.right, node.value, high)

def build_preorder(pre, i=0, low=float("-inf"), high=float("inf")):
    if i >= len(pre) or not (low <= pre[i] <= high):
        return None, i
    root = Node(pre[i])
    root.left, i = build_preorder(pre, i + 1, low, root.value)
    root.right, i = build_preorder(pre, i + 1, root.value, high)
    return root, i
