#include <iostream>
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
