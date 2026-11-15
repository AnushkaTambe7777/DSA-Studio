#include <iostream>
#include <vector>
#include <algorithm>
#include <cmath>
using namespace std;

vector<int> bucketSort(const vector<int>& values) {
  if (values.empty()) return {};

  int bucketCount = max(1, (int)sqrt(values.size()));
  int smallest = *min_element(values.begin(), values.end());
  int largest = *max_element(values.begin(), values.end());
  double width = (largest - smallest + 1.0) / bucketCount;

  vector<vector<int>> buckets(bucketCount);
  for (int value : values) {
    int index = min(bucketCount - 1, (int)((value - smallest) / width));
    buckets[index].push_back(value);
  }

  vector<int> output;
  for (auto& bucket : buckets) {
    sort(bucket.begin(), bucket.end());
    output.insert(output.end(), bucket.begin(), bucket.end());
  }
  return output;
}
