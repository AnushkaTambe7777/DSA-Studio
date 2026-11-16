def search(root, key):
    while root:
        if key == root.value:
            return root
        root = root.left if key < root.value else root.right
    return None

def insert(root, key):
    if root is None:
        return Node(key)
    if key < root.value:
        root.left = insert(root.left, key)
    elif key > root.value:
        root.right = insert(root.right, key)
    return root
