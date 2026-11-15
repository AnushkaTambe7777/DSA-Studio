#include <queue>
#include <iostream>
using namespace std;
int main() {
  queue<int> q;
  q.push(10); // enqueue
  q.push(20);
  cout << q.front() << "\n"; // 10
  q.pop(); // dequeue
  cout << q.front() << "\n"; // 20
}
