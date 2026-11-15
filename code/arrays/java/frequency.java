import java.util.HashMap;
import java.util.Map;

public class FrequencyCount {
  static Map<Integer, Integer> frequencyCount(int[] values) {
    Map<Integer, Integer> counts = new HashMap<>();
    for (int value : values) {
      counts.put(value, counts.getOrDefault(value, 0) + 1);
    }
    return counts;
  }

  public static void main(String[] args) {
    int[] numbers = {4, 2, 4, 7, 2, 4, 9};
    System.out.println(frequencyCount(numbers)); // {2=2, 4=3, 7=1, 9=1}
  }
}
