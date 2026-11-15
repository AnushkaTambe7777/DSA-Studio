#include <iostream>
#include <vector>
using namespace std;

void insertionSort(vector<int>& values) {
  for (int index = 1; index < (int)values.size(); index++) {
    int key = values[index];
    int position = index - 1;

    while (position >= 0 && values[position] > key) {
      values[position + 1] = values[position]; // shift right
      position--;
    }
    values[position + 1] = key;
  }
}

int main() {
  vector<int> data = {12, 11, 13, 5, 6};
  insertionSort(data);
  for (int value : data) cout << value << " "; // 5 6 11 12 13
  return 0;
}
