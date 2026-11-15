from collections import deque

def reverse_queue(q):
    st = []
    while q:
        st.append(q.popleft())
    while st:
        q.append(st.pop())
