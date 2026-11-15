class ArrayQueue {
  int *arr, cap, front, rear;
public:
  ArrayQueue(int c): cap(c), front(-1), rear(-1) { arr = new int[c]; }
  bool isFull(){ return rear == cap-1; }
  bool isEmpty(){ return front == -1 || front > rear; }
  void enqueue(int x){ if(isFull()) return; if(front==-1) front=0; arr[++rear]=x; }
  int dequeue(){ if(isEmpty()) return -1; int x=arr[front++]; if(front>rear){front=rear=-1;} return x; }
};
