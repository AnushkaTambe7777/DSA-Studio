#include <iostream>
#include <vector>
#include <stack>
using namespace std;
vector<int> stockSpan(const vector<int>& price){
  int n=price.size(); vector<int> span(n,1); stack<int> st; // indices
  for(int i=0;i<n;i++){
    while(!st.empty() && price[st.top()]<=price[i]) st.pop();
    span[i]=st.empty()? i+1 : i-st.top();
    st.push(i);
  }
  return span;
}
int main(){ auto s=stockSpan({100,80,60,70,60,75,85}); for(int x:s) cout<<x<<" "; cout<<"\n"; }
