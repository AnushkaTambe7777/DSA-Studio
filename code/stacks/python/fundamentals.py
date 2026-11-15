# Stack fundamentals: LIFO (Last In, First Out)
# Python list can be used as a stack with append/pop

stack = []
stack.append(10)  # push
stack.append(20)
stack.append(30)
print("Top:", stack[-1])      # 30
stack.pop()
print("After pop, top:", stack[-1])  # 20
print("Size:", len(stack))
print("Empty:", len(stack)==0)
