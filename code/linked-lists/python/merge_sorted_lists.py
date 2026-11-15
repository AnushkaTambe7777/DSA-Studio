class Node:
    def __init__(self,val): self.val=val; self.next=None

def merge_sorted(a,b):
    dummy=Node(0); tail=dummy
    while a and b:
        if a.val<=b.val: tail.next=a; a=a.next
        else: tail.next=b; b=b.next
        tail=tail.next
    tail.next=a or b
    return dummy.next

a=Node(1); a.next=Node(3); a.next.next=Node(5)
b=Node(2); b.next=Node(4); b.next.next=Node(6)
h=merge_sorted(a,b); out=[]
while h: out.append(h.val); h=h.next
print(out)
