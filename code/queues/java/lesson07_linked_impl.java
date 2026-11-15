class Node{ int data; Node next; Node(int d){data=d;} }
class LinkedQueue{
  Node front=null,rear=null;
  void enqueue(int x){ Node n=new Node(x); if(rear==null){front=rear=n;return;} rear.next=n; rear=n; }
  int dequeue(){ if(front==null) return -1; int x=front.data; front=front.next; if(front==null) rear=null; return x; }
}
