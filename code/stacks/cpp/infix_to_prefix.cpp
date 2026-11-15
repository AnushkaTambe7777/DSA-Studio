#include <iostream>
#include <stack>
#include <algorithm>
#include <cctype>
using namespace std;
int prec(char c){ if(c=='^') return 3; if(c=='*'||c=='/') return 2; if(c=='+'||c=='-') return 1; return -1; }
string infixToPostfix(string s){
  stack<char> st; string out;
  for(char c:s){
    if(isalnum(c)) out+=c;
    else if(c=='(') st.push(c);
    else if(c==')'){ while(!st.empty()&&st.top()!='('){ out+=st.top(); st.pop(); } if(!st.empty()) st.pop(); }
    else { while(!st.empty() && (prec(st.top())>prec(c) || (prec(st.top())==prec(c)&&c=='^'))){ out+=st.top(); st.pop(); } st.push(c); }
  }
  while(!st.empty()){ out+=st.top(); st.pop(); }
  return out;
}
string infixToPrefix(string s){
  reverse(s.begin(), s.end());
  for(char &c:s){ if(c=='(') c=')'; else if(c==')') c='('; }
  string post=infixToPostfix(s); reverse(post.begin(), post.end()); return post;
}
int main(){ cout<<infixToPrefix("(a-b/c)*(a/k-l)")<<"\n"; }
