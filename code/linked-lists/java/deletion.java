public class Deletion {
  static class Node{ int val; Node next; Node(int v){val=v;} }
  static Node deleteHead(Node head){ return head==null? null : head.next; }
  static Node deleteValue(Node head,int target){
    if(head==null) return null; if(head.val==target) return head.next;
    Node c=head; while(c.next!=null && c.next.val!=target) c=c.next;
    if(c.next!=null) c.next=c.next.next; return head;
  }
  static void print(Node h){ while(h!=null){ System.out.print(h.val+" "); h=h.next; } System.out.println(); }
  public static void main(String[] args){ Node head=new Node(10); head.next=new Node(20); head.next.next=new Node(30); head=deleteHead(head); head=deleteValue(head,30); print(head); }
}
