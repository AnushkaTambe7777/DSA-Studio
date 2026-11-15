#include <iostream>
using namespace std;
struct Node{ int val; Node* next; Node(int v):val(v),next(nullptr){} };
Node* mergeSorted(Node* a, Node* b){
  Node dummy(0), *tail=&dummy;
  while(a && b){ if(a->val<=b->val){ tail->next=a; a=a->next; } else { tail->next=b; b=b->next; } tail=tail->next; }
  tail->next = a? a : b;
  return dummy.next;
}
void print(Node* h){ while(h){ cout<<h->val<<" "; h=h->next; } cout<<"\n"; }
int main(){ Node* a=new Node(1); a->next=new Node(3); a->next->next=new Node(5); Node* b=new Node(2); b->next=new Node(4); b->next->next=new Node(6); print(mergeSorted(a,b)); }
