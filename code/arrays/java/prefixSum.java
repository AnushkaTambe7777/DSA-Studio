public class PrefixSum {
  static int[] buildPrefix(int[] values) {
    int[] prefix = new int[values.length + 1];
    for (int index = 0; index < values.length; index++) {
      prefix[index + 1] = prefix[index] + values[index];
    }
    return prefix;
  }

  static int rangeSum(int[] prefix, int left, int right) {
    return prefix[right + 1] - prefix[left];
  }

  public static void main(String[] args) {
    int[] numbers = {3, 1, 4, 1, 5, 9};
    int[] prefix = buildPrefix(numbers);
    System.out.println(rangeSum(prefix, 1, 4)); // 11
  }
}
