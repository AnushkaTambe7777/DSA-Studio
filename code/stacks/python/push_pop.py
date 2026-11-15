stack=[]
# Push operations
for v in [5,15,25,35]:
    stack.append(v)
    print(f"Pushed {v}, top={stack[-1]}")
# Pop operations
while stack:
    print(f"Popped {stack.pop()}")
print("Stack empty")
