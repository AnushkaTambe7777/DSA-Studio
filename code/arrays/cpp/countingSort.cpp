#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

vector<int> countingSort(const vector<int>& values) {
  if (values.empty()) return {};

  int smallest = *min_element(values.begin(), values.end());
  int largest = *max_element(values.begin(), values.end());
  vector<int> counts(largest - smallest + 1, 0);

  for (int value : values) counts[value - smallest]++;

  vector<int> output;
  output.reserve(values.size());
  for (int offset = 0; offset < (int)counts.size(); offset++) {
    for (int copy = 0; copy < counts[offset]; copy++) {
      output.push_back(smallest + offset);
    }
  }
  return output;
}
