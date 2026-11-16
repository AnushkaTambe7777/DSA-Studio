static boolean isMaxHeap(int[] a) {
  for (int i = 0; i < a.length; i++) {
    int left = 2 * i + 1, right = 2 * i + 2;
    if (left < a.length && a[i] < a[left]) return false;
    if (right < a.length && a[i] < a[right]) return false;
  }
  return true;
}

static int parent(int i) { return (i - 1) / 2; }
static int left(int i) { return 2 * i + 1; }
static int right(int i) { return 2 * i + 2; }
