#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int maxWindowSum(const vector<int>& values, int windowSize) {
  if (windowSize > (int)values.size()) return -1;

  int currentSum = 0;
  for (int i = 0; i < windowSize; i++) currentSum += values[i];

  int bestSum = currentSum;
  for (int start = 1; start + windowSize <= (int)values.size(); start++) {
    currentSum -= values[start - 1];
    currentSum += values[start + windowSize - 1];
    bestSum = max(bestSum, currentSum);
  }
  return bestSum;
}

int main() {
  vector<int> data = {2, 1, 5, 1, 3, 2};
  cout << maxWindowSum(data, 3) << endl; // 9
  return 0;
}
