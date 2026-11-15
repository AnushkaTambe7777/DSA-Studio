def enqueue(q, x): q.append(x)
def dequeue(q): return q.popleft() if q else None
def peek(q): return q[0] if q else None
