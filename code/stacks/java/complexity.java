import java.util.*;
public class StackComplexity {
  // push/pop/peek/isEmpty: O(1) time, O(1) auxiliary space
  // storing n elements: O(n) space
  public static void main(String[] args){
    Deque<Integer> st=new ArrayDeque<>();
    st.push(1); st.push(2);
    int t=st.peek(); st.pop();
    boolean e=st.isEmpty();
    System.out.println("top was "+t+", empty="+e);
  }
}
