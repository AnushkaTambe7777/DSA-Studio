public class DoublyLinkedList {
  static class DNode{ int val; DNode prev,next; DNode(int v){val=v;} }
  static DNode insertHead(DNode head,int v){ DNode n=new DNode(v); n.next=head; if(head!=null) head.prev=n; return n; }
  static DNode insertTail(DNode head,int v){ if(head==null) return new DNode(v); DNode c=head; while(c.next!=null) c=c.next; DNode n=new DNode(v); c.next=n; n.prev=c; return head; }
  static void printForward(DNode head){ for(DNode c=head;c!=null;c=c.next){ System.out.print(c.val); if(c.next!=null) System.out.print(" <-> "); } System.out.println(); }
  public static void main(String[] args){ DNode head=null; head=insertTail(head,10); head=insertTail(head,20); head=insertHead(head,5); head=insertTail(head,30); printForward(head); }
}
