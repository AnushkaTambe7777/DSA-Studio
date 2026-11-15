import java.util.ArrayDeque;
import java.util.Deque;

public class StackFundamentals {
  public static void main(String[] args){
    // Stack follows LIFO: Last In, First Out
    Deque<Integer> stack = new ArrayDeque<>();
    stack.push(10); stack.push(20); stack.push(30);
    System.out.println("Top: " + stack.peek()); // 30
    stack.pop();
    System.out.println("After pop, top: " + stack.peek()); // 20
    System.out.println("Size: " + stack.size());
    System.out.println("Empty: " + stack.isEmpty());
  }
}
