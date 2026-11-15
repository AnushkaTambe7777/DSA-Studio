public class SelectionSort {
  static void selectionSort(int[] values) {
    int n = values.length;
    for (int start = 0; start < n - 1; start++) {
      int minIndex = start;
      for (int index = start + 1; index < n; index++) {
        if (values[index] < values[minIndex]) minIndex = index;
      }
      if (minIndex != start) {
        int temp = values[start];
        values[start] = values[minIndex];
        values[minIndex] = temp;
      }
    }
  }

  public static void main(String[] args) {
    int[] data = {64, 25, 12, 22, 11};
    selectionSort(data);
    for (int value : data) System.out.print(value + " "); // 11 12 22 25 64
  }
}
