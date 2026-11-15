class Node:
    def __init__(self,val): self.val=val; self.next=None

def reverse_list(head):
    prev=None; cur=head
    while cur:
        nxt=cur.next; cur.next=prev; prev=cur; cur=nxt
    return prev

head=Node(1); head.next=Node(2); head.next.next=Node(3); head.next.next.next=Node(4)
head=reverse_list(head)
cur=head; out=[]
while cur: out.append(cur.val); cur=cur.next
print(out)
