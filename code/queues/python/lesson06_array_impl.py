class ArrayQueue:
    def __init__(self, cap):
        self.arr=[None]*cap; self.cap=cap; self.front=-1; self.rear=-1
    def is_full(self): return self.rear == self.cap-1
    def is_empty(self): return self.front == -1 or self.front > self.rear
    def enqueue(self,x):
        if self.is_full(): return False
        if self.front == -1: self.front = 0
        self.rear += 1; self.arr[self.rear]=x; return True
    def dequeue(self):
        if self.is_empty(): return None
        x=self.arr[self.front]; self.front += 1
        if self.front > self.rear: self.front=self.rear=-1
        return x
