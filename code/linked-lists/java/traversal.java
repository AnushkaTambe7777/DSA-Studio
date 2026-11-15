public class Traversal {
  static class Node{ int val; Node next; Node(int v){val=v;} }
  static void traverse(Node head){
    Node cur=head;
    while(cur!=null){ System.out.print(cur.val); if(cur.next!=null) System.out.print(" -> "); cur=cur.next; }
    System.out.println(" -> null");
  }
  public static void main(String[] args){ Node head=new Node(10); head.next=new Node(20); head.next.next=new Node(30); traverse(head); }
}
