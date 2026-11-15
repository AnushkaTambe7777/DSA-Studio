# Recursion/backtracking uses the call stack

def subsets(a):
    out=[]
    def backtrack(i, cur):
        if i==len(a):
            out.append(cur[:]); return
        backtrack(i+1,cur)
        cur.append(a[i]); backtrack(i+1,cur); cur.pop()
    backtrack(0,[])
    return out

print(subsets([1,2,3]))
