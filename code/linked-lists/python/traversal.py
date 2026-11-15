class Node:
    def __init__(self,val): self.val=val; self.next=None

def traverse(head):
    cur=head; out=[]
    while cur: out.append(str(cur.val)); cur=cur.next
    print(" -> ".join(out+["NULL"]))

head=Node(10); head.next=Node(20); head.next.next=Node(30)
traverse(head)
