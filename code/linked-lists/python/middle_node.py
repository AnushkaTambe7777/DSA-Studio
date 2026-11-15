class Node:
    def __init__(self,val): self.val=val; self.next=None

def middle_node(head):
    slow=fast=head
    while fast and fast.next:
        slow=slow.next; fast=fast.next.next
    return slow

head=Node(1); cur=head
for v in [2,3,4,5]: cur.next=Node(v); cur=cur.next
print(middle_node(head).val)
