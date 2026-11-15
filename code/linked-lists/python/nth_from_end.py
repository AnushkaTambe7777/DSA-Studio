class Node:
    def __init__(self,val): self.val=val; self.next=None

def nth_from_end(head,n):
    lead=trail=head
    for _ in range(n):
        if not lead: return None
        lead=lead.next
    while lead:
        lead=lead.next; trail=trail.next
    return trail

head=Node(1); c=head
for v in [2,3,4,5]: c.next=Node(v); c=c.next
print(nth_from_end(head,2).val)
