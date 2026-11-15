#include <iostream>
using namespace std;
struct DNode{ int val; DNode *prev,*next; DNode(int v):val(v),prev(nullptr),next(nullptr){} };
void printForward(DNode* head){ for(DNode* c=head;c;c=c->next){ cout<<c->val; if(c->next) cout<<" <-> "; } cout<<"\n"; }
DNode* insertHead(DNode* head,int v){ DNode* n=new DNode(v); n->next=head; if(head) head->prev=n; return n; }
DNode* insertTail(DNode* head,int v){ if(!head) return new DNode(v); DNode* c=head; while(c->next) c=c->next; DNode* n=new DNode(v); c->next=n; n->prev=c; return head; }
int main(){ DNode* head=null; head=insertTail(head,10); head=insertTail(head,20); head=insertHead(head,5); head=insertTail(head,30); printForward(head); }
