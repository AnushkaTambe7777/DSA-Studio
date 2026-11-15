#include <iostream>
using namespace std;
struct Node{ int val; Node* next; Node(int v):val(v),next(nullptr){} };
Node* insertHead(Node* head,int v){ Node* n=new Node(v); n->next=head; return n; }
Node* insertTail(Node* head,int v){ if(!head) return new Node(v); Node* c=head; while(c->next) c=c->next; c->next=new Node(v); return head; }
Node* insertAt(Node* head,int pos,int v){ if(pos==0) return insertHead(head,v); Node* c=head; for(int i=0;i<pos-1 && c;i++) c=c->next; if(!c) return head; Node* n=new Node(v); n->next=c->next; c->next=n; return head; }
void print(Node* h){ while(h){ cout<<h->val<<" "; h=h->next; } cout<<"\n"; }
int main(){ Node* head=null; head=insertTail(head,10); head=insertTail(head,30); head=insertHead(head,5); head=insertAt(head,2,20); print(head); }
