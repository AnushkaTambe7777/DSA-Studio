def daily_temperatures(t):
    n=len(t); ans=[0]*n; st=[]
    for i in range(n):
        while st and t[i]>t[st[-1]]:
            j=st.pop(); ans[j]=i-j
        st.append(i)
    return ans

print(daily_temperatures([73,74,75,71,69,72,76,73]))
