#include <iostream>
#include <stack>
#include <string>
#include <cctype>
using namespace std;
int prec(char c){ if(c=='^') return 3; if(c=='*'||c=='/') return 2; if(c=='+'||c=='-') return 1; return -1; }
string infixToPostfix(const string& s){
  stack<char> st; string out;
  for(char c:s){
    if(isalnum(c)) out+=c;
    else if(c=='(') st.push(c);
    else if(c==')'){ while(!st.empty()&&st.top()!='('){ out+=st.top(); st.pop(); } if(!st.empty()) st.pop(); }
    else { while(!st.empty()&&prec(st.top())>=prec(c)){ out+=st.top(); st.pop(); } st.push(c); }
  }
  while(!st.empty()){ out+=st.top(); st.pop(); }
  return out;
}
int main(){ cout<<infixToPostfix("a+b*(c^d-e)")<<"\n"; }
