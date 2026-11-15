// Monotonic decreasing deque (range max candidate)
deque<int> dq; // stores values/indices in decreasing order
auto push = [&](int x){ while(!dq.empty() && dq.back() < x) dq.pop_back(); dq.push_back(x); };
// Priority-based scheduling (max priority first)
priority_queue<pair<int,int>> pq; // {priority, taskId}
pq.push({5,1}); pq.push({2,2}); auto [p,id]=pq.top(); pq.pop();
