public class MiddleNode {
  static class Node{ int val; Node next; Node(int v){val=v;} }
  static Node middleNode(Node head){
    Node slow=head, fast=head;
    while(fast!=null && fast.next!=null){ slow=slow.next; fast=fast.next.next; }
    return slow;
  }
  public static void main(String[] args){ Node head=new Node(1); Node c=head; for(int v: new int[]{2,3,4,5}){ c.next=new Node(v); c=c.next; } System.out.println(middleNode(head).val); }
}
