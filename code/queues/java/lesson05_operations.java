void enqueue(int x){ if(rear==cap-1) return; if(front==-1) front=0; a[++rear]=x; }
int dequeue(){ if(front==-1||front>rear) throw new RuntimeException(); return a[front++]; }
int peek(){ return (front==-1)? -1 : a[front]; }
