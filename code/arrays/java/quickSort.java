public class QuickSort {
  static int partition(int[] values, int low, int high) {
    int pivot = values[high];
    int boundary = low;

    for (int index = low; index < high; index++) {
      if (values[index] < pivot) {
        int temp = values[boundary];
        values[boundary] = values[index];
        values[index] = temp;
        boundary++;
      }
    }
    int temp = values[boundary];
    values[boundary] = values[high];
    values[high] = temp;
    return boundary;
  }

  static void quickSort(int[] values, int low, int high) {
    if (low < high) {
      int pivotIndex = partition(values, low, high);
      quickSort(values, low, pivotIndex - 1);
      quickSort(values, pivotIndex + 1, high);
    }
  }
}
