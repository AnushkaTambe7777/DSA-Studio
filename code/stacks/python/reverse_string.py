def reverse_string(s):
    st=list(s)
    out=[]
    while st: out.append(st.pop())
    return ''.join(out)

print(reverse_string("hello"))
print(reverse_string("DSA Studio"))
