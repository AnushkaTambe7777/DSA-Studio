#include <iostream>
#include <vector>
using namespace std;

int binarySearch(const vector<int>& values, int target) {
  int low = 0;
  int high = (int)values.size() - 1;

  while (low <= high) {
    int mid = low + (high - low) / 2; // avoids overflow
    if (values[mid] == target) return mid;
    if (values[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}

int main() {
  vector<int> sortedValues = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
  cout << binarySearch(sortedValues, 23) << endl; // 5
  return 0;
}
