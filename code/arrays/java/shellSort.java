public class ShellSort {
  static void shellSort(int[] values) {
    int n = values.length;
    for (int gap = n / 2; gap > 0; gap /= 2) {
      for (int index = gap; index < n; index++) {
        int key = values[index];
        int position = index;

        while (position >= gap && values[position - gap] > key) {
          values[position] = values[position - gap];
          position -= gap;
        }
        values[position] = key;
      }
    }
  }
}
