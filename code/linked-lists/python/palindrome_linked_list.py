class Node:
    def __init__(self,val): self.val=val; self.next=None

def rev(h):
    p=None
    while h: n=h.next; h.next=p; p=h; h=n
    return p

def is_palindrome(head):
    if not head or not head.next: return True
    slow=fast=head
    while fast.next and fast.next.next: slow=slow.next; fast=fast.next.next
    second=rev(slow.next); p1=head; p2=second; ok=True
    while ok and p2:
        if p1.val!=p2.val: ok=False
        p1=p1.next; p2=p2.next
    slow.next=rev(second); return ok

h=Node(1); h.next=Node(2); h.next.next=Node(2); h.next.next.next=Node(1)
print("palindrome" if is_palindrome(h) else "not")
