class Stack:
    def __init__(self):
        self._data=[]
    def push(self,x): self._data.append(x)
    def pop(self):
        if self.is_empty(): raise IndexError("Underflow")
        return self._data.pop()
    def peek(self):
        if self.is_empty(): raise IndexError("Empty")
        return self._data[-1]
    def is_empty(self): return len(self._data)==0
    def size(self): return len(self._data)

st=Stack()
for i in range(1,7): st.push(i*10)
while not st.is_empty(): print(st.pop(), end=' ')
print()
