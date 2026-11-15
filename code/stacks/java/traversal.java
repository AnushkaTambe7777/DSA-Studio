import java.util.*;
public class Traversal {
  public static void main(String[] args){
    Deque<Integer> st=new ArrayDeque<>(Arrays.asList(10,20,30,40));
    Deque<Integer> tmp=new ArrayDeque<>();
    System.out.print("Top to bottom: ");
    while(!st.isEmpty()){ int x=st.pop(); System.out.print(x+" "); tmp.push(x); }
    System.out.println();
    while(!tmp.isEmpty()) st.push(tmp.pop());
    System.out.println("Restored top: " + st.peek());
  }
}
