class Node:
    def __init__(self,data):
        self.data=data; self.next=None
class LinkedStack:
    def __init__(self): self.top=None
    def push(self,x):
        n=Node(x); n.next=self.top; self.top=n
    def pop(self):
        if not self.top: print("Underflow"); return None
        v=self.top.data; self.top=self.top.next; return v
    def peek(self): return None if not self.top else self.top.data
    def is_empty(self): return self.top is None

st=LinkedStack()
for v in [10,20,30]: st.push(v)
print(st.pop()); print(st.peek())
