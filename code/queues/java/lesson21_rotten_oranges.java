static int orangesRotting(int[][] g){
  int R=g.length,C=g[0].length,fresh=0,mins=0; Queue<int[]> q=new ArrayDeque<>();
  for(int r=0;r<R;r++) for(int c=0;c<C;c++){ if(g[r][c]==2) q.offer(new int[]{r,c}); else if(g[r][c]==1) fresh++; }
  int[][] dirs={{1,0},{-1,0},{0,1},{0,-1}};
  while(!q.isEmpty() && fresh>0){ int sz=q.size(); mins++; for(int i=0;i<sz;i++){ int[] cur=q.poll(); for(int[] d:dirs){int nr=cur[0]+d[0],nc=cur[1]+d[1]; if(nr>=0&&nr<R&&nc>=0&&nc<C&&g[nr][nc]==1){g[nr][nc]=2; fresh--; q.offer(new int[]{nr,nc});}}} }
  return fresh==0?mins:-1;
}
