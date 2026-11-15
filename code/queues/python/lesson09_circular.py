class CircularQueue:
    def __init__(self,cap):
        self.arr=[None]*cap; self.cap=cap; self.front=0; self.rear=-1; self.size=0
    def enqueue(self,x):
        if self.size==self.cap: return False
        self.rear=(self.rear+1)%self.cap; self.arr[self.rear]=x; self.size+=1; return True
    def dequeue(self):
        if self.size==0: return None
        x=self.arr[self.front]; self.front=(self.front+1)%self.cap; self.size-=1; return x
