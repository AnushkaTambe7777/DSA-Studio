export const introCode = {
  python: `# Linked List Node
class ListNode:
    def __init__(self, value=0, next=None):
        self.value = value
        self.next = next

# Create a simple linked list: 1 -> 2 -> 3
head = ListNode(1, ListNode(2, ListNode(3)))
`,
  cpp: `#include <iostream>
struct ListNode {
    int val;
    ListNode *next;
    ListNode(int x) : val(x), next(nullptr) {}
};

void printList(ListNode* head) {
    while (head) {
        std::cout << head->val << " -> ";
        head = head->next;
    }
    std::cout << "NULL" << std::endl;
}

int main() {
    ListNode* head = new ListNode(1);
    head->next = new ListNode(2);
    head->next->next = new ListNode(3);
    printList(head);
    return 0;
}`,
  java: `public class ListNode {
    int val;
    ListNode next;
    public ListNode(int val) {
        this.val = val;
        this.next = null;
    }
}

public class LinkedList {
    public static void printList(ListNode head) {
        while (head != null) {
            System.out.print(head.val + " -> ");
            head = head.next;
        }
        System.out.println("null");
    }

    public static void main(String[] args) {
        ListNode head = new ListNode(1);
        head->next = new ListNode(2);
        head->next->next = new ListNode(3);
        printList(head);
    }
}`,
};

export const nodesPointersCode = {
  python: `# Linked List Node with pointer
class ListNode:
    def __init__(self, value=0, next=None):
        self.value = value
        self.next = next

# Create nodes
node1 = ListNode(10)  # HEAD
node2 = ListNode(20)
node3 = ListNode(30)

# Connect nodes
node1.next = node2
node2.next = node3

# Traversal
current = node1
while current:
    print(f"Node {current.value} -> next: {current.next}")
    current = current.next

# Output:
# Node 10 -> next: ListNode object at 0x...
# Node 20 -> next: ListNode object at 0x...
# Node 30 -> next: None
`,
  cpp: `#include <iostream>
struct ListNode {
    int val;
    ListNode *next;
    ListNode(int x) : val(x), next(nullptr) {}
};

void printList(ListNode* head) {
    while (head) {
        std::cout << head->val << " -> ";
        head = head->next;
    }
    std::cout << "NULL" << std::endl;
}

int main() {
    ListNode* head = new ListNode(10);
    ListNode* node2 = new ListNode(20);
    ListNode* node3 = new ListNode(30);
    
    head->next = node2;
    node2->next = node3;
    
    printList(head);
    return 0;
}`,
  java: `public class ListNode {
    int val;
    ListNode next;
    public ListNode(int val) {
        this.val = val;
        this.next = null;
    }
}

public class LinkedList {
    public static void printList(ListNode head) {
        while (head != null) {
            System.out.print(head.val + " -> ");
            head = head.next;
        }
        System.out.println("null");
    }

    public static void main(String[] args) {
        ListNode head = new ListNode(10);
        ListNode node2 = new ListNode(20);
        ListNode node3 = new ListNode(30);
        
        head->next = node2;
        node2->next = node3;
        
        printList(head);
    }
}`,
};

export const memoryCode = {
  python: `# Memory address simulation
# In languages like C/C++, each node has a memory address
# In Python, we simulate with object ids

node1 = ListNode(10)
node2 = ListNode(20)

# Simulate addresses (using object ids)
print(f"node1 address: {id(node1)}")
print(f"node2 address: {id(node2)}")

# The addresses are non-contiguous in memory
# This illustrates why linked lists don't need contiguous memory

# The 'next' pointer stores the reference to the next node
print(f"node1.next = {node1.next}")
`,
  cpp: `#include <iostream>
#include <cstdlib>  // for std::size_t

struct ListNode {
    int val;
    ListNode *next;
    ListNode(int x) : val(x), next(nullptr) {}
};

void printListWithAddresses(ListNode* head) {
    while (head) {
        std::cout << "Address: " << reinterpret_cast<void*>(head) 
                  << " Val: " << head->val 
                  << " Next: " << head->next 
                  << std::endl;
    }
}

int main() {
    ListNode* head = new ListNode(10);
    ListNode* node2 = new ListNode(20);
    ListNode* node3 = new ListNode(30);
    
    head->next = node2;
    node2->next = node3;
    
    printListWithAddresses(head);
    return 0;
}`,
  java: `public class ListNode {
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
}`,
};

export const operationsCode = {
  python: `# Linked List operations
def insert_at_head(head, value):
    new_node = ListNode(value)
    new_node.next = head
    return new_node

def insert_at_tail(head, value):
    if not head:
        return ListNode(value)
    current = head
    while current.next:
        current = current.next
    current.next = ListNode(value)
    return head

def delete_at_head(head):
    if not head:
        return None
    return head.next

def search(head, target):
    current = head
    while current:
        if current.value == target:
            return True
        current = current.next
    return False

def get_length(head):
    length = 0
    current = head
    while current:
        length += 1
        current = current.next
    return length

# Example usage:
head = None
head = insert_at_head(head, 10)  # 10 -> None
head = insert_at_head(head, 20)  # 20 -> 10 -> None
head = insert_at_tail(head, 30)  # 20 -> 10 -> 30 -> None
print(f"Length: {get_length(head)}")  # 3
print(f"Search 20: {search(head, 20)}")  # True
print(f"Search 99: {search(head, 99)}")  # False`,
  cpp: `#include <iostream>
struct ListNode {
    int val;
    ListNode *next;
    ListNode(int x) : val(x), next(nullptr) {}
};

ListNode* insertAtHead(ListNode* head, int value) {
    ListNode* newNode = new ListNode(value);
    newNode->next = head;
    return newNode;
}

ListNode* insertAtTail(ListNode* head, int value) {
    if (!head) {
        return new ListNode(value);
    }
    ListNode* current = head;
    while (current->next) {
        current = current->next;
    }
    current->next = new ListNode(value);
    return head;
}

ListNode* deleteAtHead(ListNode* head) {
    if (!head) return nullptr;
    ListNode* newHead = head->next;
    delete head;
    return newHead;
}

bool search(ListNode* head, int target) {
    while (head) {
        if (head->val == target) return true;
        head = head->next;
    }
    return false;
}

int getLength(ListNode* head) {
    int length = 0;
    while (head) {
        length++;
        head = head->next;
    }
    return length;
}

int main() {
    ListNode* head = nullptr;
    head = insertAtHead(head, 10);
    head = insertAtHead(head, 20);
    head = insertAtTail(head, 30);
    
    std::cout << "Length: " << getLength(head) << std::endl;  // 3
    std::cout << "Search 20: " << (search(head, 20) ? "true" : "false") << std::endl;  // true
    std::cout << "Search 99: " << (search(head, 99) ? "true" : "false") << std::endl;  // false
`,
  java: `public class ListNode {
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
`,
};
