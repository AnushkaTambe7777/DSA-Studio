public class LinkedStack {
  static class Node{ int data; Node next; Node(int d){data=d;} }
  Node top=null;
  void push(int x){ Node n=new Node(x); n.next=top; top=n; }
  int pop(){ if(top==null){ System.out.println("Underflow"); return -1; } int v=top.data; top=top.next; return v; }
  int peek(){ return top==null? -1 : top.data; }
  boolean isEmpty(){ return top==null; }
  public static void main(String[] args){
    LinkedStack st=new LinkedStack(); st.push(10); st.push(20); st.push(30);
    System.out.println(st.pop()); System.out.println(st.peek());
  }
}
