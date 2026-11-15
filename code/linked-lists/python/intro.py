# Linked List Node
class ListNode:
    def __init__(self, value=0, next=None):
        self.value = value
        self.next = next

# Create a simple linked list: 1 -> 2 -> 3
head = ListNode(1, ListNode(2, ListNode(3)))
