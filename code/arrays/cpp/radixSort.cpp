#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

void radixSort(vector<int>& values) {
  if (values.empty()) return;
  int highest = *max_element(values.begin(), values.end());

  for (int place = 1; highest / place > 0; place *= 10) {
    vector<vector<int>> buckets(10);
    for (int value : values) buckets[(value / place) % 10].push_back(value);

    int write = 0;
    for (int digit = 0; digit < 10; digit++) {
      for (int value : buckets[digit]) values[write++] = value;
    }
  }
}
