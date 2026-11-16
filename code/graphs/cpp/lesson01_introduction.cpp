#include <bits/stdc++.h>
using namespace std;

int main() {
  vector<vector<int>> adj(6);
  auto add = [&](int u, int v) { adj[u].push_back(v); adj[v].push_back(u); };
  add(0, 1); add(0, 2); add(1, 3); add(2, 3); add(3, 4); add(4, 5);
  for (int u = 0; u < 6; u++) {
    cout << char('A' + u) << " -> ";
    for (int v : adj[u]) cout << char('A' + v) << ' ';
    cout << endl;
  }
}
