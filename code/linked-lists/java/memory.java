public class ListNode {
    int val;
    ListNode next;
    public ListNode(int val) {
        this.val = val;
        this.next = null;
    }
}

public class LinkedList {
    public static void printListWithAddresses(ListNode head) {
        while (head != null) {
            System.out.println("Address: " + System.identityHashCode(head) 
                + " Val: " + head.val 
                + " Next: " + head.next);
        }
    }

    public static void main(String[] args) {
        ListNode head = new ListNode(10);
        ListNode node2 = new ListNode(20);
        ListNode node3 = new ListNode(30);
        
        head->next = node2;
        node2->next = node3;
        
        printListWithAddresses(head);
    }
}
