public class ArrayStack {
  int[] arr; int top=-1, cap;
  ArrayStack(int c){ cap=c; arr=new int[c]; }
  boolean isFull(){ return top==cap-1; }
  boolean isEmpty(){ return top==-1; }
  void push(int x){ if(isFull()){ System.out.println("Overflow"); return; } arr[++top]=x; }
  int pop(){ if(isEmpty()){ System.out.println("Underflow"); return -1; } return arr[top--]; }
  int peek(){ return isEmpty()? -1 : arr[top]; }
  public static void main(String[] args){
    ArrayStack st=new ArrayStack(4);
    for(int v: new int[]{10,20,30,40,50}) st.push(v);
    System.out.println(st.pop()); System.out.println(st.peek());
  }
}
