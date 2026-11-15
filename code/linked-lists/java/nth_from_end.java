public class NthFromEnd {
  static class Node{ int val; Node next; Node(int v){val=v;} }
  static Node nthFromEnd(Node head,int n){
    Node lead=head, trail=head;
    for(int i=0;i<n && lead!=null;i++) lead=lead.next;
    while(lead!=null){ lead=lead.next; trail=trail.next; }
    return trail;
  }
  public static void main(String[] args){ Node head=new Node(1); Node c=head; for(int v: new int[]{2,3,4,5}){ c.next=new Node(v); c=c.next; } System.out.println(nthFromEnd(head,2).val); }
}
