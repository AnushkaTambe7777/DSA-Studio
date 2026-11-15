public class CircularLinkedList {
  static class Node{ int val; Node next; Node(int v){val=v;} }
  static Node insertEnd(Node tail,int v){
    Node n=new Node(v);
    if(tail==null){ n.next=n; return n; }
    n.next=tail.next; tail.next=n; return n;
  }
  static void traverse(Node tail){
    if(tail==null) return; Node head=tail.next, c=head;
    do{ System.out.print(c.val+" "); c=c.next; } while(c!=head);
    System.out.println("(back to head)");
  }
  public static void main(String[] args){ Node tail=null; for(int v: new int[]{10,20,30,40}) tail=insertEnd(tail,v); traverse(tail); }
}
