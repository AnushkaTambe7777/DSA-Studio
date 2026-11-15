import type { SnippetSet } from './types';

export const bubbleSortCode: SnippetSet = {
  python: `def bubble_sort(values):
    n = len(values)
    for pass_number in range(n - 1):
        swapped = False
        for index in range(n - 1 - pass_number):
            if values[index] > values[index + 1]:
                values[index], values[index + 1] = (
                    values[index + 1],
                    values[index],
                )
                swapped = True
        if not swapped:
            break  # already sorted
    return values

print(bubble_sort([5, 1, 4, 2, 8]))  # [1, 2, 4, 5, 8]`,
  cpp: `#include <iostream>
#include <vector>
using namespace std;

void bubbleSort(vector<int>& values) {
  int n = (int)values.size();
  for (int pass = 0; pass < n - 1; pass++) {
    bool swapped = false;
    for (int index = 0; index < n - 1 - pass; index++) {
      if (values[index] > values[index + 1]) {
        swap(values[index], values[index + 1]);
        swapped = true;
      }
    }
    if (!swapped) break; // already sorted
  }
}

int main() {
  vector<int> data = {5, 1, 4, 2, 8};
  bubbleSort(data);
  for (int value : data) cout << value << " "; // 1 2 4 5 8
  return 0;
}`,
  java: `public class BubbleSort {
  static void bubbleSort(int[] values) {
    int n = values.length;
    for (int pass = 0; pass < n - 1; pass++) {
      boolean swapped = false;
      for (int index = 0; index < n - 1 - pass; index++) {
        if (values[index] > values[index + 1]) {
          int temp = values[index];
          values[index] = values[index + 1];
          values[index + 1] = temp;
          swapped = true;
        }
      }
      if (!swapped) break; // already sorted
    }
  }

  public static void main(String[] args) {
    int[] data = {5, 1, 4, 2, 8};
    bubbleSort(data);
    for (int value : data) System.out.print(value + " "); // 1 2 4 5 8
  }
}`,
};

export const selectionSortCode: SnippetSet = {
  python: `def selection_sort(values):
    n = len(values)
    for start in range(n - 1):
        min_index = start
        for index in range(start + 1, n):
            if values[index] < values[min_index]:
                min_index = index
        if min_index != start:
            values[start], values[min_index] = values[min_index], values[start]
    return values

print(selection_sort([64, 25, 12, 22, 11]))  # [11, 12, 22, 25, 64]`,
  cpp: `#include <iostream>
#include <vector>
using namespace std;

void selectionSort(vector<int>& values) {
  int n = (int)values.size();
  for (int start = 0; start < n - 1; start++) {
    int minIndex = start;
    for (int index = start + 1; index < n; index++) {
      if (values[index] < values[minIndex]) minIndex = index;
    }
    if (minIndex != start) swap(values[start], values[minIndex]);
  }
}

int main() {
  vector<int> data = {64, 25, 12, 22, 11};
  selectionSort(data);
  for (int value : data) cout << value << " "; // 11 12 22 25 64
  return 0;
}`,
  java: `public class SelectionSort {
  static void selectionSort(int[] values) {
    int n = values.length;
    for (int start = 0; start < n - 1; start++) {
      int minIndex = start;
      for (int index = start + 1; index < n; index++) {
        if (values[index] < values[minIndex]) minIndex = index;
      }
      if (minIndex != start) {
        int temp = values[start];
        values[start] = values[minIndex];
        values[minIndex] = temp;
      }
    }
  }

  public static void main(String[] args) {
    int[] data = {64, 25, 12, 22, 11};
    selectionSort(data);
    for (int value : data) System.out.print(value + " "); // 11 12 22 25 64
  }
}`,
};

export const insertionSortCode: SnippetSet = {
  python: `def insertion_sort(values):
    for index in range(1, len(values)):
        key = values[index]
        position = index - 1

        # Shift larger values one slot to the right.
        while position >= 0 and values[position] > key:
            values[position + 1] = values[position]
            position -= 1

        values[position + 1] = key
    return values

print(insertion_sort([12, 11, 13, 5, 6]))  # [5, 6, 11, 12, 13]`,
  cpp: `#include <iostream>
#include <vector>
using namespace std;

void insertionSort(vector<int>& values) {
  for (int index = 1; index < (int)values.size(); index++) {
    int key = values[index];
    int position = index - 1;

    while (position >= 0 && values[position] > key) {
      values[position + 1] = values[position]; // shift right
      position--;
    }
    values[position + 1] = key;
  }
}

int main() {
  vector<int> data = {12, 11, 13, 5, 6};
  insertionSort(data);
  for (int value : data) cout << value << " "; // 5 6 11 12 13
  return 0;
}`,
  java: `public class InsertionSort {
  static void insertionSort(int[] values) {
    for (int index = 1; index < values.length; index++) {
      int key = values[index];
      int position = index - 1;

      while (position >= 0 && values[position] > key) {
        values[position + 1] = values[position]; // shift right
        position--;
      }
      values[position + 1] = key;
    }
  }

  public static void main(String[] args) {
    int[] data = {12, 11, 13, 5, 6};
    insertionSort(data);
    for (int value : data) System.out.print(value + " "); // 5 6 11 12 13
  }
}`,
};

export const mergeSortCode: SnippetSet = {
  python: `def merge_sort(values):
    if len(values) <= 1:
        return values

    mid = len(values) // 2
    left = merge_sort(values[:mid])
    right = merge_sort(values[mid:])

    merged = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1

    merged.extend(left[i:])
    merged.extend(right[j:])
    return merged

print(merge_sort([38, 27, 43, 3, 9, 82, 10]))`,
  cpp: `#include <iostream>
#include <vector>
using namespace std;

void merge(vector<int>& values, int low, int mid, int high) {
  vector<int> left(values.begin() + low, values.begin() + mid + 1);
  vector<int> right(values.begin() + mid + 1, values.begin() + high + 1);

  int i = 0, j = 0, write = low;
  while (i < (int)left.size() && j < (int)right.size()) {
    if (left[i] <= right[j]) values[write++] = left[i++];
    else values[write++] = right[j++];
  }
  while (i < (int)left.size()) values[write++] = left[i++];
  while (j < (int)right.size()) values[write++] = right[j++];
}

void mergeSort(vector<int>& values, int low, int high) {
  if (low >= high) return;
  int mid = low + (high - low) / 2;
  mergeSort(values, low, mid);
  mergeSort(values, mid + 1, high);
  merge(values, low, mid, high);
}`,
  java: `public class MergeSort {
  static void merge(int[] values, int low, int mid, int high) {
    int[] left = new int[mid - low + 1];
    int[] right = new int[high - mid];
    for (int i = 0; i < left.length; i++) left[i] = values[low + i];
    for (int i = 0; i < right.length; i++) right[i] = values[mid + 1 + i];

    int i = 0, j = 0, write = low;
    while (i < left.length && j < right.length) {
      if (left[i] <= right[j]) values[write++] = left[i++];
      else values[write++] = right[j++];
    }
    while (i < left.length) values[write++] = left[i++];
    while (j < right.length) values[write++] = right[j++];
  }

  static void mergeSort(int[] values, int low, int high) {
    if (low >= high) return;
    int mid = low + (high - low) / 2;
    mergeSort(values, low, mid);
    mergeSort(values, mid + 1, high);
    merge(values, low, mid, high);
  }
}`,
};

export const quickSortCode: SnippetSet = {
  python: `def partition(values, low, high):
    pivot = values[high]
    boundary = low

    for index in range(low, high):
        if values[index] < pivot:
            values[boundary], values[index] = values[index], values[boundary]
            boundary += 1

    values[boundary], values[high] = values[high], values[boundary]
    return boundary

def quick_sort(values, low, high):
    if low < high:
        pivot_index = partition(values, low, high)
        quick_sort(values, low, pivot_index - 1)
        quick_sort(values, pivot_index + 1, high)
    return values

numbers = [10, 7, 8, 9, 1, 5]
print(quick_sort(numbers, 0, len(numbers) - 1))`,
  cpp: `#include <iostream>
#include <vector>
using namespace std;

int partitionArray(vector<int>& values, int low, int high) {
  int pivot = values[high];
  int boundary = low;

  for (int index = low; index < high; index++) {
    if (values[index] < pivot) {
      swap(values[boundary], values[index]);
      boundary++;
    }
  }
  swap(values[boundary], values[high]);
  return boundary;
}

void quickSort(vector<int>& values, int low, int high) {
  if (low < high) {
    int pivotIndex = partitionArray(values, low, high);
    quickSort(values, low, pivotIndex - 1);
    quickSort(values, pivotIndex + 1, high);
  }
}`,
  java: `public class QuickSort {
  static int partition(int[] values, int low, int high) {
    int pivot = values[high];
    int boundary = low;

    for (int index = low; index < high; index++) {
      if (values[index] < pivot) {
        int temp = values[boundary];
        values[boundary] = values[index];
        values[index] = temp;
        boundary++;
      }
    }
    int temp = values[boundary];
    values[boundary] = values[high];
    values[high] = temp;
    return boundary;
  }

  static void quickSort(int[] values, int low, int high) {
    if (low < high) {
      int pivotIndex = partition(values, low, high);
      quickSort(values, low, pivotIndex - 1);
      quickSort(values, pivotIndex + 1, high);
    }
  }
}`,
};

export const heapSortCode: SnippetSet = {
  python: `def heapify(values, size, root):
    largest = root
    left = 2 * root + 1
    right = 2 * root + 2

    if left < size and values[left] > values[largest]:
        largest = left
    if right < size and values[right] > values[largest]:
        largest = right

    if largest != root:
        values[root], values[largest] = values[largest], values[root]
        heapify(values, size, largest)

def heap_sort(values):
    n = len(values)
    for root in range(n // 2 - 1, -1, -1):
        heapify(values, n, root)

    for end in range(n - 1, 0, -1):
        values[0], values[end] = values[end], values[0]
        heapify(values, end, 0)
    return values

print(heap_sort([12, 11, 13, 5, 6, 7]))  # [5, 6, 7, 11, 12, 13]`,
  cpp: `#include <iostream>
#include <vector>
using namespace std;

void heapify(vector<int>& values, int size, int root) {
  int largest = root;
  int left = 2 * root + 1;
  int right = 2 * root + 2;

  if (left < size && values[left] > values[largest]) largest = left;
  if (right < size && values[right] > values[largest]) largest = right;

  if (largest != root) {
    swap(values[root], values[largest]);
    heapify(values, size, largest);
  }
}

void heapSort(vector<int>& values) {
  int n = (int)values.size();
  for (int root = n / 2 - 1; root >= 0; root--) heapify(values, n, root);

  for (int end = n - 1; end > 0; end--) {
    swap(values[0], values[end]);
    heapify(values, end, 0);
  }
}`,
  java: `public class HeapSort {
  static void heapify(int[] values, int size, int root) {
    int largest = root;
    int left = 2 * root + 1;
    int right = 2 * root + 2;

    if (left < size && values[left] > values[largest]) largest = left;
    if (right < size && values[right] > values[largest]) largest = right;

    if (largest != root) {
      int temp = values[root];
      values[root] = values[largest];
      values[largest] = temp;
      heapify(values, size, largest);
    }
  }

  static void heapSort(int[] values) {
    int n = values.length;
    for (int root = n / 2 - 1; root >= 0; root--) heapify(values, n, root);

    for (int end = n - 1; end > 0; end--) {
      int temp = values[0];
      values[0] = values[end];
      values[end] = temp;
      heapify(values, end, 0);
    }
  }
}`,
};

export const shellSortCode: SnippetSet = {
  python: `def shell_sort(values):
    n = len(values)
    gap = n // 2

    while gap > 0:
        for index in range(gap, n):
            key = values[index]
            position = index

            # Insertion sort inside the gap-separated chain.
            while position >= gap and values[position - gap] > key:
                values[position] = values[position - gap]
                position -= gap

            values[position] = key
        gap //= 2
    return values

print(shell_sort([12, 34, 54, 2, 3]))  # [2, 3, 12, 34, 54]`,
  cpp: `#include <iostream>
#include <vector>
using namespace std;

void shellSort(vector<int>& values) {
  int n = (int)values.size();
  for (int gap = n / 2; gap > 0; gap /= 2) {
    for (int index = gap; index < n; index++) {
      int key = values[index];
      int position = index;

      while (position >= gap && values[position - gap] > key) {
        values[position] = values[position - gap];
        position -= gap;
      }
      values[position] = key;
    }
  }
}`,
  java: `public class ShellSort {
  static void shellSort(int[] values) {
    int n = values.length;
    for (int gap = n / 2; gap > 0; gap /= 2) {
      for (int index = gap; index < n; index++) {
        int key = values[index];
        int position = index;

        while (position >= gap && values[position - gap] > key) {
          values[position] = values[position - gap];
          position -= gap;
        }
        values[position] = key;
      }
    }
  }
}`,
};

export const countingSortCode: SnippetSet = {
  python: `def counting_sort(values):
    if not values:
        return []

    smallest = min(values)
    largest = max(values)
    counts = [0] * (largest - smallest + 1)

    for value in values:
        counts[value - smallest] += 1

    output = []
    for offset, count in enumerate(counts):
        output.extend([smallest + offset] * count)
    return output

print(counting_sort([4, 2, 2, 8, 3, 3, 1]))`,
  cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

vector<int> countingSort(const vector<int>& values) {
  if (values.empty()) return {};

  int smallest = *min_element(values.begin(), values.end());
  int largest = *max_element(values.begin(), values.end());
  vector<int> counts(largest - smallest + 1, 0);

  for (int value : values) counts[value - smallest]++;

  vector<int> output;
  output.reserve(values.size());
  for (int offset = 0; offset < (int)counts.size(); offset++) {
    for (int copy = 0; copy < counts[offset]; copy++) {
      output.push_back(smallest + offset);
    }
  }
  return output;
}`,
  java: `import java.util.Arrays;

public class CountingSort {
  static int[] countingSort(int[] values) {
    if (values.length == 0) return new int[0];

    int smallest = Arrays.stream(values).min().orElse(0);
    int largest = Arrays.stream(values).max().orElse(0);
    int[] counts = new int[largest - smallest + 1];

    for (int value : values) counts[value - smallest]++;

    int[] output = new int[values.length];
    int write = 0;
    for (int offset = 0; offset < counts.length; offset++) {
      for (int copy = 0; copy < counts[offset]; copy++) {
        output[write++] = smallest + offset;
      }
    }
    return output;
  }
}`,
};

export const radixSortCode: SnippetSet = {
  python: `def radix_sort(values):
    if not values:
        return values

    highest = max(values)
    place = 1

    while highest // place > 0:
        buckets = [[] for _ in range(10)]
        for value in values:
            digit = (value // place) % 10
            buckets[digit].append(value)

        values[:] = [value for bucket in buckets for value in bucket]
        place *= 10

    return values

print(radix_sort([170, 45, 75, 90, 802, 24, 2, 66]))`,
  cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

void radixSort(vector<int>& values) {
  if (values.empty()) return;
  int highest = *max_element(values.begin(), values.end());

  for (int place = 1; highest / place > 0; place *= 10) {
    vector<vector<int>> buckets(10);
    for (int value : values) buckets[(value / place) % 10].push_back(value);

    int write = 0;
    for (int digit = 0; digit < 10; digit++) {
      for (int value : buckets[digit]) values[write++] = value;
    }
  }
}`,
  java: `import java.util.Arrays;

public class RadixSort {
  static void radixSort(int[] values) {
    if (values.length == 0) return;
    int highest = Arrays.stream(values).max().orElse(0);

    for (int place = 1; highest / place > 0; place *= 10) {
      int[] output = new int[values.length];
      int[] count = new int[10];

      for (int value : values) count[(value / place) % 10]++;
      for (int digit = 1; digit < 10; digit++) count[digit] += count[digit - 1];

      for (int index = values.length - 1; index >= 0; index--) {
        int digit = (values[index] / place) % 10;
        output[count[digit] - 1] = values[index];
        count[digit]--;
      }
      System.arraycopy(output, 0, values, 0, values.length);
    }
  }
}`,
};

export const bucketSortCode: SnippetSet = {
  python: `def bucket_sort(values):
    if not values:
        return []

    bucket_count = max(1, int(len(values) ** 0.5))
    smallest = min(values)
    largest = max(values)
    width = (largest - smallest + 1) / bucket_count

    buckets = [[] for _ in range(bucket_count)]
    for value in values:
        index = min(bucket_count - 1, int((value - smallest) / width))
        buckets[index].append(value)

    output = []
    for bucket in buckets:
        output.extend(sorted(bucket))
    return output

print(bucket_sort([42, 15, 7, 23, 9, 31]))`,
  cpp: `#include <iostream>
#include <vector>
#include <algorithm>
#include <cmath>
using namespace std;

vector<int> bucketSort(const vector<int>& values) {
  if (values.empty()) return {};

  int bucketCount = max(1, (int)sqrt(values.size()));
  int smallest = *min_element(values.begin(), values.end());
  int largest = *max_element(values.begin(), values.end());
  double width = (largest - smallest + 1.0) / bucketCount;

  vector<vector<int>> buckets(bucketCount);
  for (int value : values) {
    int index = min(bucketCount - 1, (int)((value - smallest) / width));
    buckets[index].push_back(value);
  }

  vector<int> output;
  for (auto& bucket : buckets) {
    sort(bucket.begin(), bucket.end());
    output.insert(output.end(), bucket.begin(), bucket.end());
  }
  return output;
}`,
  java: `import java.util.ArrayList;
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
}`,
};
