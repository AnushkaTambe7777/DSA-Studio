static int[] firstNegative(int[] a,int k){
  Queue<Integer> q=new ArrayDeque<>(); int[] res=new int[a.length-k+1]; int r=0;
  for(int i=0;i<a.length;i++){
    if(a[i]<0) q.offer(i);
    if(i>=k-1){ while(!q.isEmpty() && q.peek()<=i-k) q.poll(); res[r++]=q.isEmpty()?0:a[q.peek()]; }
  } return res;
}
