double density(int n, int m, bool directed) {
  double possible = directed ? n * (n - 1.0) : n * (n - 1.0) / 2.0;
  return possible == 0 ? 0 : m / possible;
}

bool handshake(vector<int>& deg, int m) {
  int sum = accumulate(deg.begin(), deg.end(), 0);
  return sum == 2 * m;
}

long long traversalCost(int n, int m, bool matrix) {
  return matrix ? 1LL * n * n : 1LL * n + m;
}
