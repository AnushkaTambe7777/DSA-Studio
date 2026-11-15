from collections import deque

def max_sliding_window(a,k):
    dq=deque(); res=[]
    for i,v in enumerate(a):
        while dq and dq[0] <= i-k: dq.popleft()
        while dq and a[dq[-1]] < v: dq.pop()
        dq.append(i)
        if i >= k-1: res.append(a[dq[0]])
    return res
