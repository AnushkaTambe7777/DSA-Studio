public class ArrayBasics {
  public static void main(String[] args) {
    int singleScore = 92;                       // one value
    int[] scores = {92, 78, 85, 66, 90};        // many values

    System.out.println(scores[0]);              // 92
    System.out.println(scores[scores.length - 1]); // 90
    System.out.println(scores.length);          // 5
  }
}
