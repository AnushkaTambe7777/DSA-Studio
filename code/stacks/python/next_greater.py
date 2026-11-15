def next_greater(a):
    n=len(a); res=[-1]*n; st=[]
    for i in range(n-1,-1,-1):
        while st and st[-1]<=a[i]: st.pop()
        if st: res[i]=st[-1]
        st.append(a[i])
    return res

print(next_greater([4,5,2,25]))
