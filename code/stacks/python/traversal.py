# Traverse a stack without permanently losing elements
stack=[10,20,30,40]
tmp=[]
print("Top to bottom:", end=" ")
while stack:
    x=stack.pop(); print(x,end=" "); tmp.append(x)
print()
# restore
while tmp: stack.append(tmp.pop())
print("Restored top:", stack[-1])
