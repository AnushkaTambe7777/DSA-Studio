public class LinearSearch {
  static int linearSearch(int[] values, int target) {
    for (int index = 0; index < values.length; index++) {
      if (values[index] == target) return index;
    }
    return -1; // not found
  }

  public static void main(String[] args) {
    int[] numbers = {12, 7, 25, 3, 18};
    System.out.println(linearSearch(numbers, 25)); // 2
    System.out.println(linearSearch(numbers, 99)); // -1
  }
}
