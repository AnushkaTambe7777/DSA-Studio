from collections import deque

def reverse_first_k(q,k):
    if k<=0 or k>len(q): return
    st=[]
    for _ in range(k): st.append(q.popleft())
    while st: q.append(st.pop())
    for _ in range(len(q)-k): q.append(q.popleft())
