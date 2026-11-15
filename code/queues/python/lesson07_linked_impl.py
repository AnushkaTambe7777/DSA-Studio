class Node:
    def __init__(self,data): self.data=data; self.next=None
class LinkedQueue:
    def __init__(self): self.front=self.rear=None
    def enqueue(self,x):
        n=Node(x)
        if not self.rear: self.front=self.rear=n; return
        self.rear.next=n; self.rear=n
    def dequeue(self):
        if not self.front: return None
        x=self.front.data; self.front=self.front.next
        if not self.front: self.rear=None
        return x
