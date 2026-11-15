import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class BucketSort {
  static List<Integer> bucketSort(int[] values) {
    List<Integer> output = new ArrayList<>();
    if (values.length == 0) return output;

    int bucketCount = Math.max(1, (int) Math.sqrt(values.length));
    int smallest = values[0];
    int largest = values[0];
    for (int value : values) {
      smallest = Math.min(smallest, value);
      largest = Math.max(largest, value);
    }
    double width = (largest - smallest + 1.0) / bucketCount;

    List<List<Integer>> buckets = new ArrayList<>();
    for (int i = 0; i < bucketCount; i++) buckets.add(new ArrayList<>());

    for (int value : values) {
      int index = Math.min(bucketCount - 1, (int) ((value - smallest) / width));
      buckets.get(index).add(value);
    }

    for (List<Integer> bucket : buckets) {
      Collections.sort(bucket);
      output.addAll(bucket);
    }
    return output;
  }
}
