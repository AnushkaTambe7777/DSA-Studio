public class ListNode {
    int val;
    ListNode next;
    public ListNode(int val) {
        this.val = val;
        this.next = null;
    }
}

public class LinkedList {
    public static ListNode insertAtHead(ListNode head, int value) {
        ListNode newNode = new ListNode(value);
        newNode.next = head;
        return newNode;
    }
    
    public static ListNode insertAtTail(ListNode head, int value) {
        if (head == null) {
            return new ListNode(value);
        }
        ListNode current = head;
        while (current.next != null) {
            current = current.next;
        }
        current.next = new ListNode(value);
        return head;
    }
    
    public static ListNode deleteAtHead(ListNode head) {
        if (head == null) return null;
        return head.next;
    }
    
    public static boolean search(ListNode head, int target) {
        while (head != null) {
            if (head.val == target) return true;
            head = head.next;
        }
        return false;
    }
    
    public static int getLength(ListNode head) {
        int length = 0;
        while (head != null) {
            length++;
            head = head.next;
        }
        return length;
    }
    
    public static void main(String[] args) {
        ListNode head = null;
        head = insertAtHead(head, 10);
        head = insertAtHead(head, 20);
        head = insertAtTail(head, 30);
        
        System.out.println("Length: " + getLength(head));  // 3
        System.out.println("Search 20: " + (search(head, 20) ? "true" : "false"));  // true
        System.out.println("Search 99: " + (search(head, 99) ? "true" : "false"));  // false
    }
