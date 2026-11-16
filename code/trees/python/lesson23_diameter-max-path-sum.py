def diameter(root):
    best = 0
    def height(node):
        nonlocal best
        if node is None:
            return -1
        left = height(node.left) + 1
        right = height(node.right) + 1
        best = max(best, left + right)
        return max(left, right)
    height(root)
    return best
