#include <iostream>
using namespace std;
struct Node{ int val; Node* next; Node(int v):val(v),next(nullptr){} };
Node* insertEnd(Node* tail,int v){
  Node* n=new Node(v);
  if(!tail){ n->next=n; return n; }
  n->next=tail->next; tail->next=n; return n;
}
void traverse(Node* tail){
  if(!tail) return; Node* head=tail->next; Node* c=head;
  do{ cout<<c->val<<" "; c=c->next; } while(c!=head);
  cout<<"(back to head)\n";
}
int main(){ Node* tail=null; for(int v: {10,20,30,40}) tail=insertEnd(tail,v); traverse(tail); }
