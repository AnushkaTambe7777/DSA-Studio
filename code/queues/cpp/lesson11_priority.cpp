#include <queue>
#include <vector>
std::priority_queue<int> maxpq; // max-heap
maxpq.push(30); maxpq.push(10); maxpq.push(50);
int top = maxpq.top(); // 50
maxpq.pop();
