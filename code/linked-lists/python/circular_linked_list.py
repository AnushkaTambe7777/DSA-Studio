class Node:
    def __init__(self,val): self.val=val; self.next=None

def insert_end(tail,val):
    n=Node(val)
    if not tail: n.next=n; return n
    n.next=tail.next; tail.next=n; return n

def traverse(tail):
    if not tail: return []
    head=tail.next; c=head; out=[]
    while True:
        out.append(c.val); c=c.next
        if c==head: break
    return out

tail=None
for v in [10,20,30,40]: tail=insert_end(tail,v)
print(traverse(tail), "(back to head)")
