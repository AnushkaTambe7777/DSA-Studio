import java.util.*;
public class StockSpan {
  static int[] stockSpan(int[] price){
    int n=price.length; int[] span=new int[n]; Deque<Integer> st=new ArrayDeque<>();
    for(int i=0;i<n;i++){
      while(!st.isEmpty() && price[st.peek()]<=price[i]) st.pop();
      span[i]=st.isEmpty()? i+1 : i-st.peek();
      st.push(i);
    }
    return span;
  }
  public static void main(String[] args){ System.out.println(Arrays.toString(stockSpan(new int[]{100,80,60,70,60,75,85}))); }
}
