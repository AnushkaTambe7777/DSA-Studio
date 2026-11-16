void siftDown(vector<int>& a, int i, int size) {
  while (true) {
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;
    if (l < size && a[l] > a[largest]) largest = l;
    if (r < size && a[r] > a[largest]) largest = r;
    if (largest == i) break;
    swap(a[i], a[largest]);
    i = largest;
  }
}

void heapSort(vector<int>& a) {
  for (int i = a.size() / 2 - 1; i >= 0; i--) siftDown(a, i, a.size());
  for (int end = a.size() - 1; end > 0; end--) {
    swap(a[0], a[end]);
    siftDown(a, 0, end);
  }
}
