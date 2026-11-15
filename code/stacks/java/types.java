import java.util.*;
public class StackTypes {
  public static void main(String[] args){
    // Dynamic stack
    Deque<Integer> dynamicSt = new ArrayDeque<>();
    for(int i=1;i<=5;i++) dynamicSt.push(i*10);
    // Fixed-size stack
    final int CAP=3; int[] arr=new int[CAP]; int[] top={-1};
    java.util.function.IntConsumer pushFixed=x->{ if(top[0]<CAP-1) arr[++top[0]]=x; else System.out.println("Overflow"); };
    pushFixed.accept(1); pushFixed.accept(2); pushFixed.accept(3); pushFixed.accept(4);
    System.out.println("Dynamic top: " + dynamicSt.peek());
  }
}
