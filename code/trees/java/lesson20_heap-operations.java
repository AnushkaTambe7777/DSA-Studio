static void siftDown(int[] a, int i, int size) {
  while (true) {
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;
    if (l < size && a[l] > a[largest]) largest = l;
    if (r < size && a[r] > a[largest]) largest = r;
    if (largest == i) break;
    int tmp = a[i]; a[i] = a[largest]; a[largest] = tmp;
    i = largest;
  }
}

static void heapSort(int[] a) {
  for (int i = a.length / 2 - 1; i >= 0; i--) siftDown(a, i, a.length);
  for (int end = a.length - 1; end > 0; end--) {
    int tmp = a[0]; a[0] = a[end]; a[end] = tmp;
    siftDown(a, 0, end);
  }
}
