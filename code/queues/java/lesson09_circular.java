class CircularQueue {
  int[] arr; int front=0,rear=-1,size=0,cap;
  CircularQueue(int c){cap=c; arr=new int[c];}
  boolean isFull(){return size==cap;} boolean isEmpty(){return size==0;}
  void enqueue(int x){ if(isFull()) return; rear=(rear+1)%cap; arr[rear]=x; size++; }
  int dequeue(){ if(isEmpty()) return -1; int x=arr[front]; front=(front+1)%cap; size--; return x; }
}
