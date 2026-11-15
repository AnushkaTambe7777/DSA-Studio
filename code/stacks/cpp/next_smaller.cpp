#include <iostream>
#include <vector>
#include <stack>
using namespace std;
vector<int> nextSmaller(const vector<int>& a){
  int n=a.size(); vector<int> res(n,-1); stack<int> st;
  for(int i=n-1;i>=0;i--){
    while(!st.empty() && st.top()>=a[i]) st.pop();
    if(!st.empty()) res[i]=st.top();
    st.push(a[i]);
  }
  return res;
}
int main(){ auto r=nextSmaller({4,8,5,2,25}); for(int x:r) cout<<x<<" "; cout<<"\n"; }
