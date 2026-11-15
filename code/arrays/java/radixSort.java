import java.util.Arrays;

public class RadixSort {
  static void radixSort(int[] values) {
    if (values.length == 0) return;
    int highest = Arrays.stream(values).max().orElse(0);

    for (int place = 1; highest / place > 0; place *= 10) {
      int[] output = new int[values.length];
      int[] count = new int[10];

      for (int value : values) count[(value / place) % 10]++;
      for (int digit = 1; digit < 10; digit++) count[digit] += count[digit - 1];

      for (int index = values.length - 1; index >= 0; index--) {
        int digit = (values[index] / place) % 10;
        output[count[digit] - 1] = values[index];
        count[digit]--;
      }
      System.arraycopy(output, 0, values, 0, values.length);
    }
  }
}
