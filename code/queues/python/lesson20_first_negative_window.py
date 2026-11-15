from collections import deque

def first_negative(a,k):
    q=deque(); res=[]
    for i,v in enumerate(a):
        if v < 0: q.append(i)
        if i >= k-1:
            while q and q[0] <= i-k: q.popleft()
            res.append(a[q[0]] if q else 0)
    return res
