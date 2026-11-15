public class ArrayOperations {
  static void traverse(int[] values) {
    for (int index = 0; index < values.length; index++) {
      System.out.println("index=" + index + ", value=" + values[index]);
    }
  }

  static int access(int[] values, int index) {
    if (index < 0 || index >= values.length) return -1;
    return values[index];
  }

  static void update(int[] values, int index, int newValue) {
    if (index >= 0 && index < values.length) {
      values[index] = newValue;
    }
  }

  static int[] insertAt(int[] values, int index, int value) {
    int[] result = new int[values.length + 1];
    for (int i = 0; i < index; i++) result[i] = values[i];
    result[index] = value;
    for (int i = index; i < values.length; i++) result[i + 1] = values[i];
    return result;
  }

  static int[] deleteAt(int[] values, int index) {
    int[] result = new int[values.length - 1];
    for (int i = 0; i < index; i++) result[i] = values[i];
    for (int i = index + 1; i < values.length; i++) result[i - 1] = values[i];
    return result;
  }
}
