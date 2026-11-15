#include <iostream>
#include <vector>
using namespace std;

void heapify(vector<int>& values, int size, int root) {
  int largest = root;
  int left = 2 * root + 1;
  int right = 2 * root + 2;

  if (left < size && values[left] > values[largest]) largest = left;
  if (right < size && values[right] > values[largest]) largest = right;

  if (largest != root) {
    swap(values[root], values[largest]);
    heapify(values, size, largest);
  }
}

void heapSort(vector<int>& values) {
  int n = (int)values.size();
  for (int root = n / 2 - 1; root >= 0; root--) heapify(values, n, root);

  for (int end = n - 1; end > 0; end--) {
    swap(values[0], values[end]);
    heapify(values, end, 0);
  }
}
