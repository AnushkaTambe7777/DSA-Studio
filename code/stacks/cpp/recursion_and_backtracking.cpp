#include <iostream>
#include <vector>
#include <string>
using namespace std;
// Recursion uses the call stack implicitly. Example: generate subsets (backtracking)
void subsetsUtil(const vector<int>& a,int i,vector<int>& cur,vector<vector<int>>& out){
  if(i==(int)a.size()){ out.push_back(cur); return; }
  subsetsUtil(a,i+1,cur,out);
  cur.push_back(a[i]); subsetsUtil(a,i+1,cur,out); cur.pop_back();
}
vector<vector<int>> subsets(const vector<int>& a){ vector<vector<int>> out; vector<int> cur; subsetsUtil(a,0,cur,out); return out; }
int main(){ auto res=subsets({1,2,3}); for(auto &s:res){ cout<<"{"; for(size_t i=0;i<s.size();i++){ if(i) cout<<","; cout<<s[i]; } cout<<"} "; } cout<<"\n"; }
