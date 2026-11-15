#include <iostream>
using namespace std;
#define MAX 100
class Stack {
  int arr[MAX]; int top;
public:
  Stack(): top(-1) {}
  bool isEmpty(){ return top==-1; }
  bool isFull(){ return top==MAX-1; }
  void push(int x){ if(isFull()){ cout<<"Overflow\n"; return; } arr[++top]=x; }
  int pop(){ if(isEmpty()){ cout<<"Underflow\n"; return -1; } return arr[top--]; }
  int peek(){ if(isEmpty()) return -1; return arr[top]; }
};
int main(){ Stack st; st.push(10); st.push(20); st.push(30); cout<<st.peek()<<"\n"; cout<<st.pop()<<"\n"; cout<<st.peek()<<"\n"; }
