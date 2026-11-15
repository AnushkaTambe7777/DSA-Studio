#include <iostream>
#include <vector>
using namespace std;

void bubbleSort(vector<int>& values) {
  int n = (int)values.size();
  for (int pass = 0; pass < n - 1; pass++) {
    bool swapped = false;
    for (int index = 0; index < n - 1 - pass; index++) {
      if (values[index] > values[index + 1]) {
        swap(values[index], values[index + 1]);
        swapped = true;
      }
    }
    if (!swapped) break; // already sorted
  }
}

int main() {
  vector<int> data = {5, 1, 4, 2, 8};
  bubbleSort(data);
  for (int value : data) cout << value << " "; // 1 2 4 5 8
  return 0;
}
