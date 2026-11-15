#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int maxSubarraySum(const vector<int>& values) {
  if (values.empty()) return 0;

  int currentSum = values[0];
  int bestSum = values[0];

  for (int index = 1; index < (int)values.size(); index++) {
    currentSum = max(values[index], currentSum + values[index]);
    bestSum = max(bestSum, currentSum);
  }
  return bestSum;
}

int main() {
  vector<int> numbers = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
  cout << maxSubarraySum(numbers) << endl; // 6
  return 0;
}
