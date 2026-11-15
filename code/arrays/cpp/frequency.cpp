#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

unordered_map<int, int> frequencyCount(const vector<int>& values) {
  unordered_map<int, int> counts;
  for (int value : values) counts[value]++;
  return counts;
}

int main() {
  vector<int> numbers = {4, 2, 4, 7, 2, 4, 9};
  unordered_map<int, int> counts = frequencyCount(numbers);

  for (auto& entry : counts) {
    cout << entry.first << " appears " << entry.second << " times" << endl;
  }
  return 0;
}
