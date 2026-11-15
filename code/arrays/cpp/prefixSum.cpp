#include <iostream>
#include <vector>
using namespace std;

vector<int> buildPrefix(const vector<int>& values) {
  vector<int> prefix(values.size() + 1, 0);
  for (int index = 0; index < (int)values.size(); index++) {
    prefix[index + 1] = prefix[index] + values[index];
  }
  return prefix;
}

int rangeSum(const vector<int>& prefix, int left, int right) {
  return prefix[right + 1] - prefix[left];
}

int main() {
  vector<int> numbers = {3, 1, 4, 1, 5, 9};
  vector<int> prefix = buildPrefix(numbers);
  cout << rangeSum(prefix, 1, 4) << endl; // 11
  return 0;
}
