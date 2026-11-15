#include <iostream>
using namespace std;
struct Node{ int val; Node* next; Node(int v):val(v),next(nullptr){} };
Node* deleteHead(Node* head){ if(!head) return nullptr; Node* n=head->next; delete head; return n; }
Node* deleteValue(Node* head,int target){ if(!head) return nullptr; if(head->val==target){ Node* n=head->next; delete head; return n; } Node* c=head; while(c->next && c->next->val!=target) c=c->next; if(c->next){ Node* d=c->next; c->next=d->next; delete d; } return head; }
void print(Node* h){ while(h){ cout<<h->val<<" "; h=h->next; } cout<<"\n"; }
int main(){ Node* head=new Node(10); head->next=new Node(20); head->next->next=new Node(30); head=deleteHead(head); head=deleteValue(head,30); print(head); }
