#include <iostream>
#include <vector>
#include <cmath>
#include <algorithm>
using namespace std;

int jumpSearch(const vector<int>& values, int target) {
  int n = (int)values.size();
  if (n == 0) return -1;

  int blockSize = (int)sqrt(n);
  int previous = 0;
  int current = min(blockSize, n) - 1;

  while (values[current] < target) {
    previous = current + 1;
    current = min(current + blockSize, n - 1);
    if (previous >= n) return -1;
  }

  for (int index = previous; index <= current; index++) {
    if (values[index] == target) return index;
    if (values[index] > target) break;
  }
  return -1;
}

int main() {
  vector<int> data = {1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21};
  cout << jumpSearch(data, 13) << endl; // 6
  return 0;
}
