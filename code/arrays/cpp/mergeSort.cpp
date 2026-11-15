#include <iostream>
#include <vector>
using namespace std;

void merge(vector<int>& values, int low, int mid, int high) {
  vector<int> left(values.begin() + low, values.begin() + mid + 1);
  vector<int> right(values.begin() + mid + 1, values.begin() + high + 1);

  int i = 0, j = 0, write = low;
  while (i < (int)left.size() && j < (int)right.size()) {
    if (left[i] <= right[j]) values[write++] = left[i++];
    else values[write++] = right[j++];
  }
  while (i < (int)left.size()) values[write++] = left[i++];
  while (j < (int)right.size()) values[write++] = right[j++];
}

void mergeSort(vector<int>& values, int low, int high) {
  if (low >= high) return;
  int mid = low + (high - low) / 2;
  mergeSort(values, low, mid);
  mergeSort(values, mid + 1, high);
  merge(values, low, mid, high);
}
