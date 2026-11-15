# Memory address simulation
# In languages like C/C++, each node has a memory address
# In Python, we simulate with object ids

node1 = ListNode(10)
node2 = ListNode(20)

# Simulate addresses (using object ids)
print(f"node1 address: {id(node1)}")
print(f"node2 address: {id(node2)}")

# The addresses are non-contiguous in memory
# This illustrates why linked lists don't need contiguous memory

# The 'next' pointer stores the reference to the next node
print(f"node1.next = {node1.next}")
