void enqueue(int x){ if(isFull()) throw new IllegalStateException("Overflow"); if(front==-1) front=0; arr[++rear]=x; }
int dequeue(){ if(isEmpty()) throw new NoSuchElementException("Underflow"); int x=arr[front++]; if(front>rear){front=rear=-1;} return x; }
