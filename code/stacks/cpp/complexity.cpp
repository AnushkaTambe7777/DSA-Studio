#include <iostream>
#include <stack>
using namespace std;
// Time & Space Complexity of Stack Operations
// push, pop, peek, isEmpty -> O(1) time, O(1) auxiliary
// Space for n elements -> O(n)
int main(){
  stack<int> st;
  st.push(1);        // O(1)
  st.push(2);        // O(1)
  int t=st.top();    // O(1)
  st.pop();          // O(1)
  bool e=st.empty(); // O(1)
  cout<<"top was "<<t<<", empty="<<e<<"\n";
  // Searching in stack requires popping elements -> O(n) time, O(n) aux
  return 0;
}
