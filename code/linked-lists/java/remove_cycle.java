public class RemoveCycle {
  static class Node{ int val; Node next; Node(int v){val=v;} }
  static void removeCycle(Node head){
    Node slow=head, fast=head; boolean found=false;
    while(fast!=null && fast.next!=null){ slow=slow.next; fast=fast.next.next; if(slow==fast){ found=true; break; } }
    if(!found) return;
    slow=head;
    if(slow==fast){ while(fast.next!=slow) fast=fast.next; }
    else { while(slow.next!=fast.next){ slow=slow.next; fast=fast.next; } }
    fast.next=null;
  }
  public static void main(String[] args){ Node head=new Node(1); head.next=new Node(2); head.next.next=new Node(3); head.next.next.next=head.next; removeCycle(head); System.out.println(head.next.next.next==null?"removed":"still"); }
}
