class ArrayStack:
    def __init__(self, capacity):
        self.arr=[None]*capacity; self.cap=capacity; self.top=-1
    def is_full(self): return self.top==self.cap-1
    def is_empty(self): return self.top==-1
    def push(self,x):
        if self.is_full(): print("Overflow"); return False
        self.top+=1; self.arr[self.top]=x; return True
    def pop(self):
        if self.is_empty(): print("Underflow"); return None
        x=self.arr[self.top]; self.top-=1; return x
    def peek(self): return None if self.is_empty() else self.arr[self.top]

st=ArrayStack(4)
for v in [10,20,30,40,50]: st.push(v)
print(st.pop()); print(st.peek())
