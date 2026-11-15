def is_valid(s: str) -> bool:
    st=[]
    match={')':'(',']':'[','}':'{'}
    for c in s:
        if c in match:
            if not st or st.pop()!=match[c]: return False
        else:
            st.append(c)
    return not st

print(is_valid("()[]{}"), is_valid("(]"))
