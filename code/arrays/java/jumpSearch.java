public class JumpSearch {
  static int jumpSearch(int[] values, int target) {
    int n = values.length;
    if (n == 0) return -1;

    int blockSize = (int) Math.sqrt(n);
    int previous = 0;
    int current = Math.min(blockSize, n) - 1;

    while (values[current] < target) {
      previous = current + 1;
      current = Math.min(current + blockSize, n - 1);
      if (previous >= n) return -1;
    }

    for (int index = previous; index <= current; index++) {
      if (values[index] == target) return index;
      if (values[index] > target) break;
    }
    return -1;
  }

  public static void main(String[] args) {
    int[] data = {1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21};
    System.out.println(jumpSearch(data, 13)); // 6
  }
}
