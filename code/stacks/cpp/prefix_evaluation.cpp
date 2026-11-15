#include <iostream>
#include <stack>
#include <sstream>
#include <vector>
#include <string>
using namespace std;
int evalPrefix(const string& expr){
  stringstream ss(expr); string tok; vector<string> toks;
  while(ss>>tok) toks.push_back(tok);
  stack<int> st;
  for(int i=(int)toks.size()-1;i>=0;i--){
    tok=toks[i];
    if(tok=="+"||tok=="-"||tok=="*"||tok=="/"){
      int a=st.top(); st.pop(); int b=st.top(); st.pop();
      if(tok=="+") st.push(a+b); else if(tok=="-") st.push(a-b); else if(tok=="*") st.push(a*b); else st.push(a/b);
    } else st.push(stoi(tok));
  }
  return st.top();
}
int main(){ cout<<evalPrefix("- + * 2 3 5 / 8 4")<<"\n"; }
