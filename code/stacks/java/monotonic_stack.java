import java.util.*;
public class MonotonicStack {
  static int[] nextGreaterIndex(int[] a){
    int n=a.length; int[] res=new int[n]; Arrays.fill(res,-1);
    Deque<Integer> st=new ArrayDeque<>();
    for(int i=0;i<n;i++){
      while(!st.isEmpty() && a[st.peek()] < a[i]) res[st.pop()]=i;
      st.push(i);
    }
    return res;
  }
  public static void main(String[] args){ System.out.println(Arrays.toString(nextGreaterIndex(new int[]{2,1,2,4,3}))); }
}
