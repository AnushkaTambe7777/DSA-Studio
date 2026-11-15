#include <iostream>
using namespace std;
struct Node{ int data; Node* next; Node(int v):data(v),next(nullptr){} };
class LinkedStack{
  Node* top=nullptr;
public:
  void push(int x){ Node* n=new Node(x); n->next=top; top=n; }
  int pop(){ if(!top){ cout<<"Underflow\n"; return -1; } int v=top->data; Node* t=top; top=top->next; delete t; return v; }
  int peek(){ return top? top->data : -1; }
  bool isEmpty(){ return top==nullptr; }
};
int main(){ LinkedStack st; st.push(10); st.push(20); st.push(30); cout<<st.pop()<<"\n"; cout<<st.peek()<<"\n"; }
