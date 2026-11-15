import java.util.*;
public class PushPop {
  public static void main(String[] args){
    Deque<Integer> st=new ArrayDeque<>();
    for(int v: new int[]{5,15,25,35}){ st.push(v); System.out.println("Pushed "+v+", top="+st.peek()); }
    while(!st.isEmpty()){ System.out.println("Popped "+st.pop()); }
    System.out.println("Stack empty");
  }
}
