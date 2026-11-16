def erase(root, key):
    if root is None:
        return None
    if key < root.value:
        root.left = erase(root.left, key)
    elif key > root.value:
        root.right = erase(root.right, key)
    else:
        if root.left is None:
            return root.right
        if root.right is None:
            return root.left
        succ = root.right
        while succ.left:
            succ = succ.left
        root.value = succ.value
        root.right = erase(root.right, succ.value)
    return root
