#include <iostream>
using namespace std;
struct Node{ int val; Node* next; Node(int v):val(v),next(nullptr){} };
void removeCycle(Node* head){
  Node *slow=head,*fast=head; bool found=false;
  while(fast && fast->next){ slow=slow->next; fast=fast->next->next; if(slow==fast){ found=true; break; } }
  if(!found) return;
  slow=head;
  if(slow==fast){ while(fast->next!=slow) fast=fast->next; }
  else { while(slow->next!=fast->next){ slow=slow->next; fast=fast->next; } }
  fast->next=nullptr;
}
int main(){ Node* head=new Node(1); head->next=new Node(2); head->next->next=new Node(3); head->next->next->next=head->next; removeCycle(head); cout<<(head->next->next->next==nullptr?"removed":"still")<<"\n"; }
