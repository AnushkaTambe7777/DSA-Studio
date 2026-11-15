#include <iostream>
using namespace std;
class ArrayStack {
  int *arr; int cap, top;
public:
  ArrayStack(int c): cap(c), top(-1){ arr=new int[c]; }
  ~ArrayStack(){ delete[] arr; }
  bool isFull(){ return top==cap-1; }
  bool isEmpty(){ return top==-1; }
  void push(int x){ if(isFull()){ cout<<"Overflow\n"; return; } arr[++top]=x; }
  int pop(){ if(isEmpty()){ cout<<"Underflow\n"; return -1; } return arr[top--]; }
  int peek(){ return isEmpty()? -1 : arr[top]; }
};
int main(){ ArrayStack st(4); st.push(10); st.push(20); st.push(30); st.push(40); st.push(50); cout<<st.pop()<<"\n"; cout<<st.peek()<<"\n"; }
