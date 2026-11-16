from collections import deque

def insert_complete(root, value):
    if root is None:
        return Node(value)
    q = deque([root])
    while q:
        node = q.popleft()
        if node.left is None:
            node.left = Node(value)
            return root
        q.append(node.left)
        if node.right is None:
            node.right = Node(value)
            return root
        q.append(node.right)
    return root
