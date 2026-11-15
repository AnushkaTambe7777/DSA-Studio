public class MatrixTraversal {
  static void traverseRowWise(int[][] matrix) {
    int rows = matrix.length;
    int cols = matrix[0].length;

    for (int row = 0; row < rows; row++) {
      for (int col = 0; col < cols; col++) {
        System.out.println("M[" + row + "][" + col + "] = " + matrix[row][col]);
      }
    }
  }

  static void traverseColumnWise(int[][] matrix) {
    int rows = matrix.length;
    int cols = matrix[0].length;

    for (int col = 0; col < cols; col++) {
      for (int row = 0; row < rows; row++) {
        System.out.println("M[" + row + "][" + col + "] = " + matrix[row][col]);
      }
    }
  }

  public static void main(String[] args) {
    int[][] matrix = {
        {10, 20, 30, 40},
        {50, 60, 70, 80},
        {90, 100, 110, 120},
    };
    traverseRowWise(matrix);
  }
}
