def eval_postfix(expr):
    st=[]
    for tok in expr.split():
        if tok in '+-*/':
            b=st.pop(); a=st.pop()
            if tok=='+': st.append(a+b)
            elif tok=='-': st.append(a-b)
            elif tok=='*': st.append(a*b)
            else: st.append(int(a/b))
        else:
            st.append(int(tok))
    return st[-1]

print(eval_postfix("2 3 1 * + 9 -"))
print(eval_postfix("5 1 2 + 4 * + 3 -"))
