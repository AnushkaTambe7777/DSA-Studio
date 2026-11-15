#include <iostream>
#include <stack>
#include <string>
using namespace std;
bool isValid(string s){
  stack<char> st;
  for(char c:s){
    if(c=='(') st.push(')');
    else if(c=='{') st.push('}');
    else if(c=='[') st.push(']');
    else { if(st.empty()||st.top()!=c) return false; st.pop(); }
  }
  return st.empty();
}
int main(){ cout<<boolalpha<<isValid("()[]{}")<<" "<<isValid("(]")<<"\n"; }
