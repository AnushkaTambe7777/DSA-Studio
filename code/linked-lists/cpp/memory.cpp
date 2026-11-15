#include <iostream>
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
}
