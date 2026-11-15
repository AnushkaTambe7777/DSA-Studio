struct Node { int data; Node* next; Node(int v):data(v),next(nullptr){} };
class LinkedQueue {
  Node *front=nullptr, *rear=nullptr;
public:
  void enqueue(int x){ Node* n=new Node(x); if(!rear){front=rear=n;return;} rear->next=n; rear=n; }
  int dequeue(){ if(!front) return -1; Node* t=front; int x=t->data; front=front->next; if(!front) rear=nullptr; delete t; return x; }
};
