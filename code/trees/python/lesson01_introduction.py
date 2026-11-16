class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

root = Node(8)
root.left = Node(4)
root.right = Node(12)
print(root.value, "has children", root.left.value, root.right.value)
