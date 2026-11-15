# Linked List operations
def insert_at_head(head, value):
    new_node = ListNode(value)
    new_node.next = head
    return new_node

def insert_at_tail(head, value):
    if not head:
        return ListNode(value)
    current = head
    while current.next:
        current = current.next
    current.next = ListNode(value)
    return head

def delete_at_head(head):
    if not head:
        return None
    return head.next

def search(head, target):
    current = head
    while current:
        if current.value == target:
            return True
        current = current.next
    return False

def get_length(head):
    length = 0
    current = head
    while current:
        length += 1
        current = current.next
    return length

# Example usage:
head = None
head = insert_at_head(head, 10)  # 10 -> None
head = insert_at_head(head, 20)  # 20 -> 10 -> None
head = insert_at_tail(head, 30)  # 20 -> 10 -> 30 -> None
print(f"Length: {get_length(head)}")  # 3
print(f"Search 20: {search(head, 20)}")  # True
print(f"Search 99: {search(head, 99)}")  # False
