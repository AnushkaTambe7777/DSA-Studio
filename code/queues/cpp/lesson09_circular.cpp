class CircularQueue {
  int *arr, cap, front, rear, size;
public:
  CircularQueue(int c):cap(c),front(0),rear(-1),size(0){arr=new int[c];}
  bool isFull(){return size==cap;} bool isEmpty(){return size==0;}
  void enqueue(int x){ if(isFull()) return; rear=(rear+1)%cap; arr[rear]=x; size++; }
  int dequeue(){ if(isEmpty()) return -1; int x=arr[front]; front=(front+1)%cap; size--; return x; }
};
