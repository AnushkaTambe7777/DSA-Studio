void interleave(queue<int>& q){
  int half=q.size()/2; queue<int> first;
  for(int i=0;i<half;i++){ first.push(q.front()); q.pop(); }
  while(!first.empty()){ q.push(first.front()); first.pop(); q.push(q.front()); q.pop(); }
}
