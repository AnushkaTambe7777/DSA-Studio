#include <iostream>
#include <vector>
#include <stack>
using namespace std;
// Monotonic decreasing stack to find next greater element indices
vector<int> nextGreaterIndex(const vector<int>& a){
  int n=a.size(); vector<int> res(n,-1); stack<int> st; // stores indices
  for(int i=0;i<n;i++){
    while(!st.empty() && a[st.top()] < a[i]){ res[st.top()]=i; st.pop(); }
    st.push(i);
  }
  return res;
}
int main(){ auto r=nextGreaterIndex({2,1,2,4,3}); for(int x:r) cout<<x<<" "; cout<<"\n"; }
