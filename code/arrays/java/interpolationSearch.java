public class InterpolationSearch {
  static int interpolationSearch(int[] values, int target) {
    int low = 0;
    int high = values.length - 1;

    while (low <= high && target >= values[low] && target <= values[high]) {
      if (values[high] == values[low]) {
        return values[low] == target ? low : -1;
      }

      int position = low + (int) (((long) (target - values[low]) * (high - low))
          / (values[high] - values[low]));

      if (values[position] == target) return position;
      if (values[position] < target) low = position + 1;
      else high = position - 1;
    }
    return -1;
  }

  public static void main(String[] args) {
    int[] data = {10, 20, 30, 40, 50, 60, 70, 80, 90, 100};
    System.out.println(interpolationSearch(data, 70)); // 6
  }
}
