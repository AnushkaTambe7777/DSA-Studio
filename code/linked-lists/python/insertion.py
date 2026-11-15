class Node:
    def __init__(self,val): self.val=val; self.next=None

def insert_head(head,val):
    n=Node(val); n.next=head; return n
def insert_tail(head,val):
    if not head: return Node(val)
    c=head
    while c.next: c=c.next
    c.next=Node(val); return head
def insert_at(head,pos,val):
    if pos==0: return insert_head(head,val)
    c=head
    for _ in range(pos-1):
        if not c: return head
        c=c.next
    n=Node(val); n.next=c.next; c.next=n; return head

def to_list(h):
    out=[]
    while h: out.append(h.val); h=h.next
    return out

head=None
head=insert_tail(head,10); head=insert_tail(head,30); head=insert_head(head,5); head=insert_at(head,2,20)
print(to_list(head))
