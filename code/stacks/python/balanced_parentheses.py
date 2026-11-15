def is_balanced(s):
    st=[]
    pairs={')':'(', '}':'{', ']':'['}
    for c in s:
        if c in '({[': st.append(c)
        elif c in ')}]':
            if not st or st[-1]!=pairs[c]: return False
            st.pop()
    return len(st)==0

for s in ["{[()]}","((())","([)]",""]:
    print(s, "->", "balanced" if is_balanced(s) else "not balanced")
