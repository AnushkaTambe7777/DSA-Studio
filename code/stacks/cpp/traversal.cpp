#include <iostream>
#include <stack>
#include <vector>
using namespace std;
// Traverse without losing elements: copy to temp, print, restore
int main(){
  stack<int> st; for(int v:{10,20,30,40}) st.push(v);
  vector<int> tmp;
  cout<<"Top to bottom: ";
  while(!st.empty()){ cout<<st.top()<<" "; tmp.push_back(st.top()); st.pop(); }
  cout<<"\n";
  for(int i=(int)tmp.size()-1;i>=0;i--) st.push(tmp[i]); // restore
  cout<<"Restored top: "<<st.top()<<"\n";
  return 0;
}
