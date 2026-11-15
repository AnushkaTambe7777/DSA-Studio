#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int binarySearchRange(const vector<int>& values, int target, int low, int high) {
  while (low <= high) {
    int mid = low + (high - low) / 2;
    if (values[mid] == target) return mid;
    if (values[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}

int exponentialSearch(const vector<int>& values, int target) {
  int n = (int)values.size();
  if (n == 0) return -1;
  if (values[0] == target) return 0;

  int bound = 1;
  while (bound < n && values[bound] < target) bound *= 2;

  int low = bound / 2;
  int high = min(bound, n - 1);
  return binarySearchRange(values, target, low, high);
}

int main() {
  vector<int> data = {1, 2, 4, 8, 16, 32, 64, 128, 256, 512};
  cout << exponentialSearch(data, 64) << endl; // 6
  return 0;
}
