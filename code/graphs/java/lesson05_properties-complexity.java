static double density(int n, int m, boolean directed) {
  double possible = directed ? n * (n - 1.0) : n * (n - 1.0) / 2.0;
  return possible == 0 ? 0 : m / possible;
}

static boolean handshake(int[] deg, int m) {
  int sum = 0;
  for (int d : deg) sum += d;
  return sum == 2 * m;
}

static long traversalCost(int n, int m, boolean matrix) {
  return matrix ? 1L * n * n : 1L * n + m;
}
