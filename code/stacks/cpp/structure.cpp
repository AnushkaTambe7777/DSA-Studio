#include <iostream>
using namespace std;

struct StackNode {
  int data;
  StackNode* next;
  StackNode(int v): data(v), next(nullptr) {}
};

// A stack tracks only its TOP element
struct Stack {
  StackNode* top;
  Stack(): top(nullptr) {}
  bool isEmpty(){ return top==nullptr; }
};

int main(){
  Stack st; cout << (st.isEmpty()?"empty":"not empty") << "\n";
  st.top = new StackNode(42);
  cout << "Top data: " << st.top->data << "\n";
  return 0;
}
