class ArrayQueue {
  int[] a; int front=-1,rear=-1;
  ArrayQueue(int cap){ a=new int[cap]; }
  boolean isEmpty(){ return front==-1; }
  boolean isFull(){ return rear==a.length-1; }
}
