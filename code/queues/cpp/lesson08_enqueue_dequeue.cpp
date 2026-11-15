void enqueue(int x){
  if(isFull()){ cout<<"Overflow"; return; }
  if(front==-1) front=0;
  arr[++rear]=x;
}
int dequeue(){
  if(isEmpty()){ cout<<"Underflow"; return -1; }
  int x=arr[front++];
  if(front>rear){ front=rear=-1; }
  return x;
}
