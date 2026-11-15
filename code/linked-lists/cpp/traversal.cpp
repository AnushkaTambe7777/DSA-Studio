#include <iostream>
using namespace std;
struct Node{ int val; Node* next; Node(int v):val(v),next(nullptr){} };
void traverse(Node* head){
  Node* cur=head;
  while(cur){ cout<<cur->val; if(cur->next) cout<<" -> "; cur=cur->next; }
  cout<<" -> NULL\n";
}
int main(){ Node* head=new Node(10); head->next=new Node(20); head->next->next=new Node(30); traverse(head); }
