public class MemoryModel {
  public static void main(String[] args) {
    int[] values = {10, 20, 30, 40};
    int baseAddress = 4096;
    int elementSize = Integer.BYTES; // 4 bytes

    for (int index = 0; index < values.length; index++) {
      int address = baseAddress + index * elementSize;
      System.out.println("A[" + index + "] = " + values[index]
          + " at address " + address);
    }

    // address = baseAddress + (index * elementSize)
  }
}
