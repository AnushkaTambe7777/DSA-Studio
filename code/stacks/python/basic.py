class Stack:
    def __init__(self, capacity=100):
        self.arr=[None]*capacity; self.top=-1; self.capacity=capacity
    def is_empty(self): return self.top==-1
    def is_full(self): return self.top==self.capacity-1
    def push(self,x):
        if self.is_full(): print("Overflow"); return
        self.top+=1; self.arr[self.top]=x
    def pop(self):
        if self.is_empty(): print("Underflow"); return None
        x=self.arr[self.top]; self.top-=1; return x
    def peek(self):
        return None if self.is_empty() else self.arr[self.top]

st=Stack(); st.push(10); st.push(20); st.push(30)
print(st.peek()); print(st.pop()); print(st.peek())
