import java.util.Arrays;

public class CountingSort {
  static int[] countingSort(int[] values) {
    if (values.length == 0) return new int[0];

    int smallest = Arrays.stream(values).min().orElse(0);
    int largest = Arrays.stream(values).max().orElse(0);
    int[] counts = new int[largest - smallest + 1];

    for (int value : values) counts[value - smallest]++;

    int[] output = new int[values.length];
    int write = 0;
    for (int offset = 0; offset < counts.length; offset++) {
      for (int copy = 0; copy < counts[offset]; copy++) {
        output[write++] = smallest + offset;
      }
    }
    return output;
  }
}
