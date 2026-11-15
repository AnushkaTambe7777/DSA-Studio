class Node:
    def __init__(self,val): self.val=val; self.next=None

def remove_cycle(head):
    slow=fast=head; found=False
    while fast and fast.next:
        slow=slow.next; fast=fast.next.next
        if slow is fast: found=True; break
    if not found: return
    slow=head
    if slow is fast:
        while fast.next is not slow: fast=fast.next
    else:
        while slow.next is not fast.next:
            slow=slow.next; fast=fast.next
    fast.next=None

head=Node(1); head.next=Node(2); head.next.next=Node(3); head.next.next.next=head.next
remove_cycle(head)
print("removed" if head.next.next.next is None else "still")
