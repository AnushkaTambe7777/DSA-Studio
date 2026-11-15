class MyQueue:
    def __init__(self): self.ins=[]; self.outs=[]
    def _move(self):
        if not self.outs:
            while self.ins: self.outs.append(self.ins.pop())
    def push(self,x): self.ins.append(x)
    def pop(self): self._move(); return self.outs.pop()
    def peek(self): self._move(); return self.outs[-1]
    def empty(self): return not self.ins and not self.outs
