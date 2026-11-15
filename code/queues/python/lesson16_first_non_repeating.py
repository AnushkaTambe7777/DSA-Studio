from collections import deque

def first_non_repeating(s):
    freq={}; q=deque(); out=[]
    for c in s:
        freq[c]=freq.get(c,0)+1; q.append(c)
        while q and freq[q[0]]>1: q.popleft()
        out.append(q[0] if q else '#')
    return ''.join(out)
