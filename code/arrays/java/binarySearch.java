public class BinarySearch {
  static int binarySearch(int[] values, int target) {
    int low = 0;
    int high = values.length - 1;

    while (low <= high) {
      int mid = low + (high - low) / 2; // avoids overflow
      if (values[mid] == target) return mid;
      if (values[mid] < target) low = mid + 1;
      else high = mid - 1;
    }
    return -1;
  }

  public static void main(String[] args) {
    int[] sortedValues = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
    System.out.println(binarySearch(sortedValues, 23)); // 5
  }
}
