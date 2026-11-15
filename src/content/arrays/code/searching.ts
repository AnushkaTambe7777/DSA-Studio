import type { SnippetSet } from './types';

export const linearSearchCode: SnippetSet = {
  python: `def linear_search(values, target):
    """Return the index of target, or -1 if it is absent."""
    for index in range(len(values)):
        if values[index] == target:
            return index
    return -1

numbers = [12, 7, 25, 3, 18]
print(linear_search(numbers, 25))  # 2
print(linear_search(numbers, 99))  # -1`,
  cpp: `#include <iostream>
#include <vector>
using namespace std;

int linearSearch(const vector<int>& values, int target) {
  for (int index = 0; index < (int)values.size(); index++) {
    if (values[index] == target) return index;
  }
  return -1; // not found
}

int main() {
  vector<int> numbers = {12, 7, 25, 3, 18};
  cout << linearSearch(numbers, 25) << endl; // 2
  cout << linearSearch(numbers, 99) << endl; // -1
  return 0;
}`,
  java: `public class LinearSearch {
  static int linearSearch(int[] values, int target) {
    for (int index = 0; index < values.length; index++) {
      if (values[index] == target) return index;
    }
    return -1; // not found
  }

  public static void main(String[] args) {
    int[] numbers = {12, 7, 25, 3, 18};
    System.out.println(linearSearch(numbers, 25)); // 2
    System.out.println(linearSearch(numbers, 99)); // -1
  }
}`,
};

export const binarySearchCode: SnippetSet = {
  python: `def binary_search(values, target):
    """Iterative binary search on a sorted list."""
    low = 0
    high = len(values) - 1

    while low <= high:
        mid = (low + high) // 2
        if values[mid] == target:
            return mid
        elif values[mid] < target:
            low = mid + 1   # discard the left half
        else:
            high = mid - 1  # discard the right half

    return -1

sorted_values = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
print(binary_search(sorted_values, 23))  # 5`,
  cpp: `#include <iostream>
#include <vector>
using namespace std;

int binarySearch(const vector<int>& values, int target) {
  int low = 0;
  int high = (int)values.size() - 1;

  while (low <= high) {
    int mid = low + (high - low) / 2; // avoids overflow
    if (values[mid] == target) return mid;
    if (values[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}

int main() {
  vector<int> sortedValues = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
  cout << binarySearch(sortedValues, 23) << endl; // 5
  return 0;
}`,
  java: `public class BinarySearch {
  static int binarySearch(int[] values, int target) {
    int low = 0;
    int high = values.length - 1;

    while (low <= high) {
      int mid = low + (high - low) / 2; // avoids overflow
      if (values[mid] == target) return mid;
      if (values[mid] < target) low = mid + 1;
      else high = mid - 1;
    }
    return -1;
  }

  public static void main(String[] args) {
    int[] sortedValues = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
    System.out.println(binarySearch(sortedValues, 23)); // 5
  }
}`,
};

export const jumpSearchCode: SnippetSet = {
  python: `import math

def jump_search(values, target):
    n = len(values)
    if n == 0:
        return -1

    block_size = int(math.sqrt(n))
    previous = 0
    current = min(block_size, n) - 1

    # Jump forward until the block may contain the target.
    while values[current] < target:
        previous = current + 1
        current = min(current + block_size, n - 1)
        if previous >= n:
            return -1

    # Linear scan inside the chosen block.
    for index in range(previous, current + 1):
        if values[index] == target:
            return index
        if values[index] > target:
            break
    return -1

data = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21]
print(jump_search(data, 13))  # 6`,
  cpp: `#include <iostream>
#include <vector>
#include <cmath>
#include <algorithm>
using namespace std;

int jumpSearch(const vector<int>& values, int target) {
  int n = (int)values.size();
  if (n == 0) return -1;

  int blockSize = (int)sqrt(n);
  int previous = 0;
  int current = min(blockSize, n) - 1;

  while (values[current] < target) {
    previous = current + 1;
    current = min(current + blockSize, n - 1);
    if (previous >= n) return -1;
  }

  for (int index = previous; index <= current; index++) {
    if (values[index] == target) return index;
    if (values[index] > target) break;
  }
  return -1;
}

int main() {
  vector<int> data = {1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21};
  cout << jumpSearch(data, 13) << endl; // 6
  return 0;
}`,
  java: `public class JumpSearch {
  static int jumpSearch(int[] values, int target) {
    int n = values.length;
    if (n == 0) return -1;

    int blockSize = (int) Math.sqrt(n);
    int previous = 0;
    int current = Math.min(blockSize, n) - 1;

    while (values[current] < target) {
      previous = current + 1;
      current = Math.min(current + blockSize, n - 1);
      if (previous >= n) return -1;
    }

    for (int index = previous; index <= current; index++) {
      if (values[index] == target) return index;
      if (values[index] > target) break;
    }
    return -1;
  }

  public static void main(String[] args) {
    int[] data = {1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21};
    System.out.println(jumpSearch(data, 13)); // 6
  }
}`,
};

export const interpolationSearchCode: SnippetSet = {
  python: `def interpolation_search(values, target):
    low = 0
    high = len(values) - 1

    while low <= high and values[low] <= target <= values[high]:
        if values[high] == values[low]:
            return low if values[low] == target else -1

        # Estimate where the target should be.
        position = low + ((target - values[low]) * (high - low)) // (
            values[high] - values[low]
        )

        if values[position] == target:
            return position
        elif values[position] < target:
            low = position + 1
        else:
            high = position - 1

    return -1

data = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
print(interpolation_search(data, 70))  # 6`,
  cpp: `#include <iostream>
#include <vector>
using namespace std;

int interpolationSearch(const vector<int>& values, int target) {
  int low = 0;
  int high = (int)values.size() - 1;

  while (low <= high && target >= values[low] && target <= values[high]) {
    if (values[high] == values[low]) {
      return values[low] == target ? low : -1;
    }

    int position = low + ((long long)(target - values[low]) * (high - low))
                             / (values[high] - values[low]);

    if (values[position] == target) return position;
    if (values[position] < target) low = position + 1;
    else high = position - 1;
  }
  return -1;
}

int main() {
  vector<int> data = {10, 20, 30, 40, 50, 60, 70, 80, 90, 100};
  cout << interpolationSearch(data, 70) << endl; // 6
  return 0;
}`,
  java: `public class InterpolationSearch {
  static int interpolationSearch(int[] values, int target) {
    int low = 0;
    int high = values.length - 1;

    while (low <= high && target >= values[low] && target <= values[high]) {
      if (values[high] == values[low]) {
        return values[low] == target ? low : -1;
      }

      int position = low + (int) (((long) (target - values[low]) * (high - low))
          / (values[high] - values[low]));

      if (values[position] == target) return position;
      if (values[position] < target) low = position + 1;
      else high = position - 1;
    }
    return -1;
  }

  public static void main(String[] args) {
    int[] data = {10, 20, 30, 40, 50, 60, 70, 80, 90, 100};
    System.out.println(interpolationSearch(data, 70)); // 6
  }
}`,
};

export const exponentialSearchCode: SnippetSet = {
  python: `def binary_search_range(values, target, low, high):
    while low <= high:
        mid = (low + high) // 2
        if values[mid] == target:
            return mid
        elif values[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

def exponential_search(values, target):
    n = len(values)
    if n == 0:
        return -1
    if values[0] == target:
        return 0

    # Double the bound until it covers the target.
    bound = 1
    while bound < n and values[bound] < target:
        bound *= 2

    low = bound // 2
    high = min(bound, n - 1)
    return binary_search_range(values, target, low, high)

data = [1, 2, 4, 8, 16, 32, 64, 128, 256, 512]
print(exponential_search(data, 64))  # 6`,
  cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int binarySearchRange(const vector<int>& values, int target, int low, int high) {
  while (low <= high) {
    int mid = low + (high - low) / 2;
    if (values[mid] == target) return mid;
    if (values[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}

int exponentialSearch(const vector<int>& values, int target) {
  int n = (int)values.size();
  if (n == 0) return -1;
  if (values[0] == target) return 0;

  int bound = 1;
  while (bound < n && values[bound] < target) bound *= 2;

  int low = bound / 2;
  int high = min(bound, n - 1);
  return binarySearchRange(values, target, low, high);
}

int main() {
  vector<int> data = {1, 2, 4, 8, 16, 32, 64, 128, 256, 512};
  cout << exponentialSearch(data, 64) << endl; // 6
  return 0;
}`,
  java: `public class ExponentialSearch {
  static int binarySearchRange(int[] values, int target, int low, int high) {
    while (low <= high) {
      int mid = low + (high - low) / 2;
      if (values[mid] == target) return mid;
      if (values[mid] < target) low = mid + 1;
      else high = mid - 1;
    }
    return -1;
  }

  static int exponentialSearch(int[] values, int target) {
    int n = values.length;
    if (n == 0) return -1;
    if (values[0] == target) return 0;

    int bound = 1;
    while (bound < n && values[bound] < target) bound *= 2;

    int low = bound / 2;
    int high = Math.min(bound, n - 1);
    return binarySearchRange(values, target, low, high);
  }

  public static void main(String[] args) {
    int[] data = {1, 2, 4, 8, 16, 32, 64, 128, 256, 512};
    System.out.println(exponentialSearch(data, 64)); // 6
  }
}`,
};
