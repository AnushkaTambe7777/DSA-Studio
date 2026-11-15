class DNode:
    def __init__(self,val):
        self.val=val; self.prev=None; self.next=None

def insert_head(head,val):
    n=DNode(val); n.next=head
    if head: head.prev=n
    return n

def insert_tail(head,val):
    if not head: return DNode(val)
    c=head
    while c.next: c=c.next
    n=DNode(val); c.next=n; n.prev=c
    return head

def forward_vals(head):
    out=[]; c=head
    while c: out.append(c.val); c=c.next
    return out

head=None
for op in [("t",10),("t",20),("h",5),("t",30)]:
    head = insert_tail(head,op[1]) if op[0]=="t" else insert_head(head,op[1])
print(forward_vals(head))
