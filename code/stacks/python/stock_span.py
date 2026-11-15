def stock_span(price):
    n=len(price); span=[1]*n; st=[]
    for i in range(n):
        while st and price[st[-1]]<=price[i]: st.pop()
        span[i]=i+1 if not st else i-st[-1]
        st.append(i)
    return span

print(stock_span([100,80,60,70,60,75,85]))
