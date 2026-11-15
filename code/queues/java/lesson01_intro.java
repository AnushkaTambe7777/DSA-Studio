import java.util.*;
class Main {
  public static void main(String[] args) {
    Queue<Integer> q = new ArrayDeque<>();
    q.offer(10); // enqueue
    q.offer(20);
    System.out.println(q.peek()); // FRONT 10
    q.poll(); // dequeue
    System.out.println(q.peek()); // 20
  }
}
