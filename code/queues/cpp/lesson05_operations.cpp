void enqueue(int x){ if(rear==cap-1) return; if(front==-1) front=0; arr[++rear]=x; }
int dequeue(){ if(front==-1||front>rear) return -1; return arr[front++]; }
int peek(){ return (front==-1)? -1 : arr[front]; }
