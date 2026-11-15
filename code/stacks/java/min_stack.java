import java.util.*;
public class MinStack {
  Deque<Integer> st=new ArrayDeque<>(), mn=new ArrayDeque<>();
  void push(int x){ st.push(x); mn.push(mn.isEmpty()? x : Math.min(x,mn.peek())); }
  void pop(){ st.pop(); mn.pop(); }
  int top(){ return st.peek(); }
  int getMin(){ return mn.peek(); }
  public static void main(String[] args){
    MinStack ms=new MinStack(); for(int v: new int[]{5,3,7,2}) ms.push(v);
    System.out.println(ms.getMin()); ms.pop(); System.out.println(ms.getMin());
  }
}
