from collections import deque

def generate_binary(n):
    res=[]; q=deque(["1"])
    for _ in range(n):
        s=q.popleft(); res.append(s)
        q.append(s+"0"); q.append(s+"1")
    return res
