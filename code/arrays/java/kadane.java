public class Kadane {
  static int maxSubarraySum(int[] values) {
    if (values.length == 0) return 0;

    int currentSum = values[0];
    int bestSum = values[0];

    for (int index = 1; index < values.length; index++) {
      currentSum = Math.max(values[index], currentSum + values[index]);
      bestSum = Math.max(bestSum, currentSum);
    }
    return bestSum;
  }

  public static void main(String[] args) {
    int[] numbers = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    System.out.println(maxSubarraySum(numbers)); // 6
  }
}
