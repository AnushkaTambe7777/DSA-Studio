class ArrayQueue:
    def __init__(self, cap):
        self.a=[None]*cap; self.front=-1; self.rear=-1
    def is_empty(self): return self.front==-1
    def is_full(self): return self.rear==len(self.a)-1
