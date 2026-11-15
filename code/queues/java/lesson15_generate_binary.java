static List<String> generateBinary(int n){
  List<String> res=new ArrayList<>(); Queue<String> q=new ArrayDeque<>();
  q.offer("1");
  for(int i=0;i<n;i++){ String s=q.poll(); res.add(s); q.offer(s+"0"); q.offer(s+"1"); }
  return res;
}
