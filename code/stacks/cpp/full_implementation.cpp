#include <iostream>
#include <stdexcept>
using namespace std;
template<typename T>
class Stack {
  T* arr; int cap, topIdx;
  void resize(){ cap*=2; T* n=new T[cap]; for(int i=0;i<=topIdx;i++) n[i]=arr[i]; delete[] arr; arr=n; }
public:
  Stack(int c=4):cap(c),topIdx(-1){ arr=new T[cap]; }
  ~Stack(){ delete[] arr; }
  bool empty() const { return topIdx==-1; }
  int size() const { return topIdx+1; }
  void push(const T& x){ if(topIdx==cap-1) resize(); arr[++topIdx]=x; }
  T pop(){ if(empty()) throw runtime_error("Underflow"); return arr[topIdx--]; }
  T& top(){ if(empty()) throw runtime_error("Empty"); return arr[topIdx]; }
};
int main(){ Stack<int> st; for(int i=1;i<=6;i++) st.push(i*10); while(!st.empty()){ cout<<st.top()<<" "; st.pop(); } cout<<"\n"; }
