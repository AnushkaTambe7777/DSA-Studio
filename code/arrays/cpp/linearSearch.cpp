#include <iostream>
#include <vector>
using namespace std;

int linearSearch(const vector<int>& values, int target) {
  for (int index = 0; index < (int)values.size(); index++) {
    if (values[index] == target) return index;
  }
  return -1; // not found
}

int main() {
  vector<int> numbers = {12, 7, 25, 3, 18};
  cout << linearSearch(numbers, 25) << endl; // 2
  cout << linearSearch(numbers, 99) << endl; // -1
  return 0;
}
