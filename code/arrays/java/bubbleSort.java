public class BubbleSort {
  static void bubbleSort(int[] values) {
    int n = values.length;
    for (int pass = 0; pass < n - 1; pass++) {
      boolean swapped = false;
      for (int index = 0; index < n - 1 - pass; index++) {
        if (values[index] > values[index + 1]) {
          int temp = values[index];
          values[index] = values[index + 1];
          values[index + 1] = temp;
          swapped = true;
        }
      }
      if (!swapped) break; // already sorted
    }
  }

  public static void main(String[] args) {
    int[] data = {5, 1, 4, 2, 8};
    bubbleSort(data);
    for (int value : data) System.out.print(value + " "); // 1 2 4 5 8
  }
}
