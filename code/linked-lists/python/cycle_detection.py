class Node:
    def __init__(self,val): self.val=val; self.next=None

def has_cycle(head):
    slow=fast=head
    while fast and fast.next:
        slow=slow.next; fast=fast.next.next
        if slow is fast: return True
    return False

head=Node(1); head.next=Node(2); head.next.next=Node(3); head.next.next.next=head.next
print("cycle" if has_cycle(head) else "no cycle")
