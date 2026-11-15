vector<string> generateBinary(int n){
  vector<string> res; queue<string> q; q.push("1");
  for(int i=0;i<n;i++){ string s=q.front(); q.pop(); res.push_back(s); q.push(s+"0"); q.push(s+"1"); }
  return res;
}
