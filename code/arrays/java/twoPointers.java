public class TwoPointers {
  static int[] twoSumSorted(int[] values, int target) {
    int left = 0;
    int right = values.length - 1;

    while (left < right) {
      int sum = values[left] + values[right];
      if (sum == target) return new int[] {left, right};
      if (sum < target) left++;
      else right--;
    }
    return new int[] {-1, -1};
  }

  public static void main(String[] args) {
    int[] numbers = {1, 2, 3, 4, 6, 8, 11};
    int[] result = twoSumSorted(numbers, 10);
    System.out.println(result[0] + ", " + result[1]); // 3, 4
  }
}
