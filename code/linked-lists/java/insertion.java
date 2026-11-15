public class Insertion {
  static class Node{ int val; Node next; Node(int v){val=v;} }
  static Node insertHead(Node head,int v){ Node n=new Node(v); n.next=head; return n; }
  static Node insertTail(Node head,int v){ if(head==null) return new Node(v); Node c=head; while(c.next!=null) c=c.next; c.next=new Node(v); return head; }
  static Node insertAt(Node head,int pos,int v){ if(pos==0) return insertHead(head,v); Node c=head; for(int i=0;i<pos-1 && c!=null;i++) c=c.next; if(c==null) return head; Node n=new Node(v); n.next=c.next; c.next=n; return head; }
  static void print(Node h){ while(h!=null){ System.out.print(h.val+" "); h=h.next; } System.out.println(); }
  public static void main(String[] args){ Node head=null; head=insertTail(head,10); head=insertTail(head,30); head=insertHead(head,5); head=insertAt(head,2,20); print(head); }
}
