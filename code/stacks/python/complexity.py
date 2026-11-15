# Stack operation complexities
# push: O(1) time
# pop:  O(1) time
# peek/top: O(1) time
# is_empty: O(1) time
# space for n elements: O(n)

stack=[]
stack.append(1)      # O(1)
stack.append(2)      # O(1)
top = stack[-1]      # O(1)
stack.pop()          # O(1)
empty = len(stack)==0
print(top, empty)

# Searching an element in a stack is O(n) because you may need to pop/scan all.
