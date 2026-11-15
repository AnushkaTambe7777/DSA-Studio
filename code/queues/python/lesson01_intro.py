from collections import deque

q = deque()
q.append(10)      # enqueue at REAR
q.append(20)
print(q[0])       # FRONT -> 10
q.popleft()       # dequeue from FRONT
print(q[0])       # 20
