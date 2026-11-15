class MinStack:
    def __init__(self):
        self.st=[]; self.mn=[]
    def push(self,x):
        self.st.append(x)
        self.mn.append(x if not self.mn else min(x,self.mn[-1]))
    def pop(self):
        self.st.pop(); self.mn.pop()
    def top(self): return self.st[-1]
    def get_min(self): return self.mn[-1]

ms=MinStack()
for v in [5,3,7,2]: ms.push(v)
print(ms.get_min()); ms.pop(); print(ms.get_min())
