#include <iostream>
#include <stack>
#include <string>
using namespace std;
string reverseString(const string& s){
  stack<char> st; for(char c:s) st.push(c);
  string out; while(!st.empty()){ out+=st.top(); st.pop(); }
  return out;
}
int main(){ cout<<reverseString("hello")<<"\n"; cout<<reverseString("DSA Studio")<<"\n"; }
