void reverseFirstK(queue<int>& q,int k){
  if(k<=0 || k>q.size()) return;
  stack<int> st;
  for(int i=0;i<k;i++){ st.push(q.front()); q.pop(); }
  while(!st.empty()){ q.push(st.top()); st.pop(); }
  for(int i=0;i<(int)q.size()-k;i++){ q.push(q.front()); q.pop(); }
}
