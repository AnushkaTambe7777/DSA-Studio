#include <iostream>
using namespace std;
struct Node{ int val; Node* next; Node(int v):val(v),next(nullptr){} };
Node* nthFromEnd(Node* head,int n){
  Node *lead=head,*trail=head;
  for(int i=0;i<n && lead;i++) lead=lead->next;
  if(!lead) return head; // n == length, handle as needed
  while(lead->next){ lead=lead->next; trail=trail->next; }
  return trail->next; // node to remove or target; adjust per use
}
Node* getNthFromEnd(Node* head,int n){
  Node *lead=head,*trail=head; for(int i=0;i<n && lead;i++) lead=lead->next; while(lead){ lead=lead->next; trail=trail->next; } return trail;
}
int main(){ Node* head=new Node(1); Node* c=head; for(int v: {2,3,4,5}){ c->next=new Node(v); c=c->next; } cout<<getNthFromEnd(head,2)->val<<"\n"; }
