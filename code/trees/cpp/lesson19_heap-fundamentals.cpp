bool isMaxHeap(vector<int>& a) {
  for (int i = 0; i < (int)a.size(); i++) {
    int left = 2 * i + 1, right = 2 * i + 2;
    if (left < a.size() && a[i] < a[left]) return false;
    if (right < a.size() && a[i] < a[right]) return false;
  }
  return true;
}

int parent(int i) { return (i - 1) / 2; }
int left(int i) { return 2 * i + 1; }
int right(int i) { return 2 * i + 2; }
