public class PalindromeLinkedList {
  static class Node{ int val; Node next; Node(int v){val=v;} }
  static Node rev(Node h){ Node p=null; while(h!=null){ Node n=h.next; h.next=p; p=h; h=n; } return p; }
  static boolean isPalindrome(Node head){
    if(head==null||head.next==null) return true;
    Node slow=head, fast=head; while(fast.next!=null && fast.next.next!=null){ slow=slow.next; fast=fast.next.next; }
    Node second=rev(slow.next), p1=head, p2=second; boolean ok=true;
    while(ok && p2!=null){ if(p1.val!=p2.val) ok=false; p1=p1.next; p2=p2.next; }
    slow.next=rev(second); return ok;
  }
  public static void main(String[] args){ Node h=new Node(1); h.next=new Node(2); h.next.next=new Node(2); h.next.next.next=new Node(1); System.out.println(isPalindrome(h)?"palindrome":"not"); }
}
