#include <iostream>
#include <vector>
using namespace std;
int main(){
  vector<int> st;
  // Push operations
  for(int v: {5,15,25,35}){ st.push_back(v); cout<<"Pushed "<<v<<", top="<<st.back()<<"\n"; }
  // Pop operations
  while(!st.empty()){ cout<<"Popped "<<st.back()<<"\n"; st.pop_back(); }
  cout<<"Stack empty\n";
  return 0;
}
