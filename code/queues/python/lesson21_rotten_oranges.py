from collections import deque

def oranges_rotting(grid):
    R,C=len(grid),len(grid[0]); q=deque(); fresh=0
    for r in range(R):
        for c in range(C):
            if grid[r][c]==2: q.append((r,c,0))
            elif grid[r][c]==1: fresh+=1
    mins=0; dirs=[(1,0),(-1,0),(0,1),(0,-1)]
    while q:
        r,c,t=q.popleft(); mins=max(mins,t)
        for dr,dc in dirs:
            nr,nc=r+dr,c+dc
            if 0<=nr<R and 0<=nc<C and grid[nr][nc]==1:
                grid[nr][nc]=2; fresh-=1; q.append((nr,nc,t+1))
    return mins if fresh==0 else -1
