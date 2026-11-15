#include <iostream>
#include <vector>
using namespace std;

int partitionArray(vector<int>& values, int low, int high) {
  int pivot = values[high];
  int boundary = low;

  for (int index = low; index < high; index++) {
    if (values[index] < pivot) {
      swap(values[boundary], values[index]);
      boundary++;
    }
  }
  swap(values[boundary], values[high]);
  return boundary;
}

void quickSort(vector<int>& values, int low, int high) {
  if (low < high) {
    int pivotIndex = partitionArray(values, low, high);
    quickSort(values, low, pivotIndex - 1);
    quickSort(values, pivotIndex + 1, high);
  }
}
