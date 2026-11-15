#include <iostream>
#include <stack>
#include <sstream>
#include <string>
using namespace std;
int evalPostfix(const string& expr){
  stack<int> st; string tok; stringstream ss(expr);
  while(ss>>tok){
    if(tok=="+"||tok=="-"||tok=="*"||tok=="/"){
      int b=st.top(); st.pop(); int a=st.top(); st.pop();
      if(tok=="+") st.push(a+b); else if(tok=="-") st.push(a-b); else if(tok=="*") st.push(a*b); else st.push(a/b);
    } else st.push(stoi(tok));
  }
  return st.top();
}
int main(){ cout<<evalPostfix("2 3 1 * + 9 -")<<"\n"; cout<<evalPostfix("5 1 2 + 4 * + 3 -")<<"\n"; }
