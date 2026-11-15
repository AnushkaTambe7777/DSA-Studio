#include <iostream>
using namespace std;
struct Node{ int val; Node* next; Node(int v):val(v),next(nullptr){} };
Node* rev(Node* h){ Node* p=nullptr; while(h){ Node* n=h->next; h->next=p; p=h; h=n; } return p; }
bool isPalindrome(Node* head){
  if(!head||!head->next) return true;
  Node *slow=head,*fast=head; while(fast->next && fast->next->next){ slow=slow->next; fast=fast->next->next; }
  Node* second=rev(slow->next); Node* p1=head; Node* p2=second; bool ok=true;
  while(ok && p2){ if(p1->val!=p2->val) ok=false; p1=p1->next; p2=p2->next; }
  slow->next=rev(second); return ok;
}
int main(){ Node* h=new Node(1); h->next=new Node(2); h->next->next=new Node(2); h->next->next->next=new Node(1); cout<<(isPalindrome(h)?"palindrome":"not")<<"\n"; }
