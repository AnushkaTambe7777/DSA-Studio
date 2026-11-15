def eval_prefix(expr):
    toks=expr.split()
    st=[]
    for tok in reversed(toks):
        if tok in '+-*/':
            a=st.pop(); b=st.pop()
            if tok=='+': st.append(a+b)
            elif tok=='-': st.append(a-b)
            elif tok=='*': st.append(a*b)
            else: st.append(int(a/b))
        else:
            st.append(int(tok))
    return st[-1]

print(eval_prefix("- + * 2 3 5 / 8 4"))
