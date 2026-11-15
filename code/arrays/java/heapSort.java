public class HeapSort {
  static void heapify(int[] values, int size, int root) {
    int largest = root;
    int left = 2 * root + 1;
    int right = 2 * root + 2;

    if (left < size && values[left] > values[largest]) largest = left;
    if (right < size && values[right] > values[largest]) largest = right;

    if (largest != root) {
      int temp = values[root];
      values[root] = values[largest];
      values[largest] = temp;
      heapify(values, size, largest);
    }
  }

  static void heapSort(int[] values) {
    int n = values.length;
    for (int root = n / 2 - 1; root >= 0; root--) heapify(values, n, root);

    for (int end = n - 1; end > 0; end--) {
      int temp = values[0];
      values[0] = values[end];
      values[end] = temp;
      heapify(values, end, 0);
    }
  }
}
