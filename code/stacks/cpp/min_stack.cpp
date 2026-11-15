#include <iostream>
#include <stack>
using namespace std;
class MinStack{
  stack<int> st, mn;
public:
  void push(int x){ st.push(x); if(mn.empty()||x<=mn.top()) mn.push(x); else mn.push(mn.top()); }
  void pop(){ st.pop(); mn.pop(); }
  int top(){ return st.top(); }
  int getMin(){ return mn.top(); }
};
int main(){ MinStack ms; ms.push(5); ms.push(3); ms.push(7); ms.push(2); cout<<ms.getMin()<<"\n"; ms.pop(); cout<<ms.getMin()<<"\n"; }
