def enqueue(self,x):
    if self.is_full(): raise OverflowError('Overflow')
    if self.front==-1: self.front=0
    self.rear+=1; self.arr[self.rear]=x

def dequeue(self):
    if self.is_empty(): raise IndexError('Underflow')
    x=self.arr[self.front]; self.front+=1
    if self.front>self.rear: self.front=self.rear=-1
    return x
