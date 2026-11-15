def next_greater_index(a):
    n=len(a); res=[-1]*n; st=[]  # indices, values decreasing
    for i in range(n):
        while st and a[st[-1]] < a[i]:
            res[st.pop()] = i
        st.append(i)
    return res

print(next_greater_index([2,1,2,4,3]))
