#include <iostream>
#include <vector>
using namespace std;

pair<int, int> twoSumSorted(const vector<int>& values, int target) {
  int left = 0;
  int right = (int)values.size() - 1;

  while (left < right) {
    int sum = values[left] + values[right];
    if (sum == target) return {left, right};
    if (sum < target) left++;
    else right--;
  }
  return {-1, -1};
}

int main() {
  vector<int> numbers = {1, 2, 3, 4, 6, 8, 11};
  auto result = twoSumSorted(numbers, 10);
  cout << result.first << ", " << result.second << endl; // 3, 4
  return 0;
}
