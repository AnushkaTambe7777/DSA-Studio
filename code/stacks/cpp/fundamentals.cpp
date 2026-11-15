#include <iostream>
#include <stack>
using namespace std;

int main(){
  // Stack follows LIFO: Last In, First Out
  stack<int> st;
  st.push(10); st.push(20); st.push(30);
  cout << "Top: " << st.top() << "\n"; // 30
  st.pop();
  cout << "After pop, top: " << st.top() << "\n"; // 20
  cout << "Size: " << st.size() << "\n";
  cout << "Empty: " << (st.empty()?"yes":"no") << "\n";
  return 0;
}
