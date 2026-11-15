public class BasicStack {
  static class Stack {
    int[] arr; int top=-1;
    Stack(int cap){ arr=new int[cap]; }
    boolean isEmpty(){ return top==-1; }
    boolean isFull(){ return top==arr.length-1; }
    void push(int x){ if(isFull()){ System.out.println("Overflow"); return; } arr[++top]=x; }
    int pop(){ if(isEmpty()){ System.out.println("Underflow"); return -1; } return arr[top--]; }
    int peek(){ return isEmpty()? -1 : arr[top]; }
  }
  public static void main(String[] args){
    Stack st=new Stack(100); st.push(10); st.push(20); st.push(30);
    System.out.println(st.peek()); System.out.println(st.pop()); System.out.println(st.peek());
  }
}
