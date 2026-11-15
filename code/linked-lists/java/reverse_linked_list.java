public class ReverseLinkedList {
  static class Node{ int val; Node next; Node(int v){val=v;} }
  static Node reverseList(Node head){
    Node prev=null, cur=head;
    while(cur!=null){ Node nxt=cur.next; cur.next=prev; prev=cur; cur=nxt; }
    return prev;
  }
  public static void main(String[] args){ Node head=new Node(1); head.next=new Node(2); head.next.next=new Node(3); head.next.next.next=new Node(4); head=reverseList(head);
    while(head!=null){ System.out.print(head.val+" "); head=head.next; } System.out.println(); }
}
