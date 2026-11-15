#include <iostream>
#include <vector>
using namespace std;

void selectionSort(vector<int>& values) {
  int n = (int)values.size();
  for (int start = 0; start < n - 1; start++) {
    int minIndex = start;
    for (int index = start + 1; index < n; index++) {
      if (values[index] < values[minIndex]) minIndex = index;
    }
    if (minIndex != start) swap(values[start], values[minIndex]);
  }
}

int main() {
  vector<int> data = {64, 25, 12, 22, 11};
  selectionSort(data);
  for (int value : data) cout << value << " "; // 11 12 22 25 64
  return 0;
}
