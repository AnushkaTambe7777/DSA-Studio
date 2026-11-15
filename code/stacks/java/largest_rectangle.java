import java.util.*;
public class LargestRectangleHistogram {
  static int largestRectangleArea(int[] h){
    Deque<Integer> st=new ArrayDeque<>(); int maxA=0,n=h.length;
    for(int i=0;i<=n;i++){
      int cur=(i==n)?0:h[i];
      while(!st.isEmpty() && cur<h[st.peek()]){
        int height=h[st.pop()];
        int width=st.isEmpty()? i : i-st.peek()-1;
        maxA=Math.max(maxA,height*width);
      }
      st.push(i);
    }
    return maxA;
  }
  public static void main(String[] args){ System.out.println(largestRectangleArea(new int[]{2,1,5,6,2,3})); }
}
