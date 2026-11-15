import java.util.*;
public class NextGreaterElement {
  static int[] nextGreater(int[] a){
    int n=a.length; int[] res=new int[n]; Arrays.fill(res,-1);
    Deque<Integer> st=new ArrayDeque<>();
    for(int i=n-1;i>=0;i--){
      while(!st.isEmpty() && st.peek()<=a[i]) st.pop();
      if(!st.isEmpty()) res[i]=st.peek();
      st.push(a[i]);
    }
    return res;
  }
  public static void main(String[] args){ System.out.println(Arrays.toString(nextGreater(new int[]{4,5,2,25}))); }
}
