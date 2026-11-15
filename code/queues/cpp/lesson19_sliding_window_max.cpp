vector<int> maxSlidingWindow(vector<int>& a,int k){
  deque<int> dq; vector<int> res;
  for(int i=0;i<a.size();i++){
    while(!dq.empty() && dq.front()<=i-k) dq.pop_front();
    while(!dq.empty() && a[dq.back()] < a[i]) dq.pop_back();
    dq.push_back(i);
    if(i>=k-1) res.push_back(a[dq.front()]);
  } return res;
}
