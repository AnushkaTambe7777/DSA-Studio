class StackNode {
  int data; StackNode next;
  StackNode(int data){ this.data = data; this.next = null; }
}

class Stack {
  StackNode top; // stack tracks only TOP
  boolean isEmpty(){ return top == null; }
}

public class StackStructure {
  public static void main(String[] args){
    Stack st = new Stack();
    System.out.println(st.isEmpty());
    st.top = new StackNode(42);
    System.out.println(st.top.data);
  }
}
