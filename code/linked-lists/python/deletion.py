class Node:
    def __init__(self,val): self.val=val; self.next=None

def delete_head(head):
    return None if not head else head.next

def delete_value(head,target):
    if not head: return None
    if head.val==target: return head.next
    c=head
    while c.next and c.next.val!=target: c=c.next
    if c.next: c.next=c.next.next
    return head

def to_list(h):
    out=[]
    while h: out.append(h.val); h=h.next
    return out

head=Node(10); head.next=Node(20); head.next.next=Node(30)
head=delete_head(head); head=delete_value(head,30)
print(to_list(head))
