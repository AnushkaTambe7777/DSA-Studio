def prec(c):
    if c=='^': return 3
    if c in '*/': return 2
    if c in '+-': return 1
    return -1

def infix_to_postfix(s):
    st=[]; out=[]
    for c in s:
        if c.isalnum(): out.append(c)
        elif c=='(': st.append(c)
        elif c==')':
            while st and st[-1]!='(': out.append(st.pop())
            if st: st.pop()
        else:
            while st and prec(st[-1])>=prec(c): out.append(st.pop())
            st.append(c)
    while st: out.append(st.pop())
    return ''.join(out)

print(infix_to_postfix("a+b*(c^d-e)"))
