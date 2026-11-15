class ArrayQueue {
  int[] arr; int front=-1, rear=-1, cap;
  ArrayQueue(int c){ cap=c; arr=new int[c]; }
  boolean isFull(){ return rear==cap-1; }
  boolean isEmpty(){ return front==-1 || front>rear; }
  void enqueue(int x){ if(isFull()) return; if(front==-1) front=0; arr[++rear]=x; }
  int dequeue(){ if(isEmpty()) return -1; int x=arr[front++]; if(front>rear){front=rear=-1;} return x; }
}
