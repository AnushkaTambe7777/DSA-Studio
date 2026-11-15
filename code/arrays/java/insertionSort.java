public class InsertionSort {
  static void insertionSort(int[] values) {
    for (int index = 1; index < values.length; index++) {
      int key = values[index];
      int position = index - 1;

      while (position >= 0 && values[position] > key) {
        values[position + 1] = values[position]; // shift right
        position--;
      }
      values[position + 1] = key;
    }
  }

  public static void main(String[] args) {
    int[] data = {12, 11, 13, 5, 6};
    insertionSort(data);
    for (int value : data) System.out.print(value + " "); // 5 6 11 12 13
  }
}
