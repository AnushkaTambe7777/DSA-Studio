class Node {
  int value;
  Node left, right;
  Node(int value) { this.value = value; }
}

public class Main {
  public static void main(String[] args) {
    Node root = new Node(8);
    root.left = new Node(4);
    root.right = new Node(12);
    System.out.println(root.value + " has children " + root.left.value + ", " + root.right.value);
  }
}
