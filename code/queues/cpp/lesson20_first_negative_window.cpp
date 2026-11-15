vector<int> firstNegative(vector<int>& a,int k){
  queue<int> q; vector<int> res;
  for(int i=0;i<a.size();i++){
    if(a[i]<0) q.push(i);
    if(i>=k-1){
      while(!q.empty() && q.front()<=i-k) q.pop();
      res.push_back(q.empty()?0:a[q.front()]);
    }
  } return res;
}
