# Linked List Node with pointer
class ListNode:
    def __init__(self, value=0, next=None):
        self.value = value
        self.next = next

# Create nodes
node1 = ListNode(10)  # HEAD
node2 = ListNode(20)
node3 = ListNode(30)

# Connect nodes
node1.next = node2
node2.next = node3

# Traversal
current = node1
while current:
    print(f"Node {current.value} -> next: {current.next}")
    current = current.next

# Output:
# Node 10 -> next: ListNode object at 0x...
# Node 20 -> next: ListNode object at 0x...
# Node 30 -> next: None
