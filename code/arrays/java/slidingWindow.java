public class SlidingWindow {
  static int maxWindowSum(int[] values, int windowSize) {
    if (windowSize > values.length) return -1;

    int currentSum = 0;
    for (int i = 0; i < windowSize; i++) currentSum += values[i];

    int bestSum = currentSum;
    for (int start = 1; start + windowSize <= values.length; start++) {
      currentSum -= values[start - 1];
      currentSum += values[start + windowSize - 1];
      bestSum = Math.max(bestSum, currentSum);
    }
    return bestSum;
  }

  public static void main(String[] args) {
    int[] data = {2, 1, 5, 1, 3, 2};
    System.out.println(maxWindowSum(data, 3)); // 9
  }
}
