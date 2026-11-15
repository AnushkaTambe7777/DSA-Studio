#include <iostream>
using namespace std;
struct Node{ int val; Node* next; Node(int v):val(v),next(nullptr){} };
Node* reverseList(Node* head){
  Node *prev=nullptr,*cur=head;
  while(cur){ Node* nxt=cur->next; cur->next=prev; prev=cur; cur=nxt; }
  return prev;
}
void print(Node* h){ while(h){ cout<<h->val<<" "; h=h->next; } cout<<"\n"; }
int main(){ Node* head=new Node(1); head->next=new Node(2); head->next->next=new Node(3); head->next->next->next=new Node(4); head=reverseList(head); print(head); }
