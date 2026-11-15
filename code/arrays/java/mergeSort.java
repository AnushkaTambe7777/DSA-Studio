public class MergeSort {
  static void merge(int[] values, int low, int mid, int high) {
    int[] left = new int[mid - low + 1];
    int[] right = new int[high - mid];
    for (int i = 0; i < left.length; i++) left[i] = values[low + i];
    for (int i = 0; i < right.length; i++) right[i] = values[mid + 1 + i];

    int i = 0, j = 0, write = low;
    while (i < left.length && j < right.length) {
      if (left[i] <= right[j]) values[write++] = left[i++];
      else values[write++] = right[j++];
    }
    while (i < left.length) values[write++] = left[i++];
    while (j < right.length) values[write++] = right[j++];
  }

  static void mergeSort(int[] values, int low, int high) {
    if (low >= high) return;
    int mid = low + (high - low) / 2;
    mergeSort(values, low, mid);
    mergeSort(values, mid + 1, high);
    merge(values, low, mid, high);
  }
}
