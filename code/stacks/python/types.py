# Types of stacks
# 1) Dynamic stack (Python list / linked list) - grows as needed
# 2) Fixed-size stack (array with capacity) - can overflow

# Dynamic
dynamic = []
for x in [10,20,30,40,50]:
    dynamic.append(x)

# Fixed-size
CAP = 3
arr = [None]*CAP
top = -1
def push_fixed(x):
    global top
    if top < CAP-1:
        top += 1; arr[top]=x
    else:
        print("Overflow")
push_fixed(1); push_fixed(2); push_fixed(3); push_fixed(4)
print("Dynamic top:", dynamic[-1])
