import type { SnippetSet } from './types';

export const twoPointersCode: SnippetSet = {
  python: `def two_sum_sorted(values, target):
    left = 0
    right = len(values) - 1

    while left < right:
        current_sum = values[left] + values[right]

        if current_sum == target:
            return left, right
        elif current_sum < target:
            left += 1       # need a larger sum
        else:
            right -= 1      # need a smaller sum

    return -1, -1

numbers = [1, 2, 3, 4, 6, 8, 11]
print(two_sum_sorted(numbers, 10))  # (3, 4) -> 4 + 6`,
  cpp: `#include <iostream>
#include <vector>
using namespace std;

pair<int, int> twoSumSorted(const vector<int>& values, int target) {
  int left = 0;
  int right = (int)values.size() - 1;

  while (left < right) {
    int sum = values[left] + values[right];
    if (sum == target) return {left, right};
    if (sum < target) left++;
    else right--;
  }
  return {-1, -1};
}

int main() {
  vector<int> numbers = {1, 2, 3, 4, 6, 8, 11};
  auto result = twoSumSorted(numbers, 10);
  cout << result.first << ", " << result.second << endl; // 3, 4
  return 0;
}`,
  java: `public class TwoPointers {
  static int[] twoSumSorted(int[] values, int target) {
    int left = 0;
    int right = values.length - 1;

    while (left < right) {
      int sum = values[left] + values[right];
      if (sum == target) return new int[] {left, right};
      if (sum < target) left++;
      else right--;
    }
    return new int[] {-1, -1};
  }

  public static void main(String[] args) {
    int[] numbers = {1, 2, 3, 4, 6, 8, 11};
    int[] result = twoSumSorted(numbers, 10);
    System.out.println(result[0] + ", " + result[1]); // 3, 4
  }
}`,
};

export const slidingWindowCode: SnippetSet = {
  python: `def max_window_sum(values, window_size):
    if window_size > len(values):
        return None

    current_sum = sum(values[:window_size])
    best_sum = current_sum

    for start in range(1, len(values) - window_size + 1):
        leaving = values[start - 1]
        entering = values[start + window_size - 1]
        current_sum = current_sum - leaving + entering
        best_sum = max(best_sum, current_sum)

    return best_sum

print(max_window_sum([2, 1, 5, 1, 3, 2], 3))  # 9`,
  cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int maxWindowSum(const vector<int>& values, int windowSize) {
  if (windowSize > (int)values.size()) return -1;

  int currentSum = 0;
  for (int i = 0; i < windowSize; i++) currentSum += values[i];

  int bestSum = currentSum;
  for (int start = 1; start + windowSize <= (int)values.size(); start++) {
    currentSum -= values[start - 1];
    currentSum += values[start + windowSize - 1];
    bestSum = max(bestSum, currentSum);
  }
  return bestSum;
}

int main() {
  vector<int> data = {2, 1, 5, 1, 3, 2};
  cout << maxWindowSum(data, 3) << endl; // 9
  return 0;
}`,
  java: `public class SlidingWindow {
  static int maxWindowSum(int[] values, int windowSize) {
    if (windowSize > values.length) return -1;

    int currentSum = 0;
    for (int i = 0; i < windowSize; i++) currentSum += values[i];

    int bestSum = currentSum;
    for (int start = 1; start + windowSize <= values.length; start++) {
      currentSum -= values[start - 1];
      currentSum += values[start + windowSize - 1];
      bestSum = Math.max(bestSum, currentSum);
    }
    return bestSum;
  }

  public static void main(String[] args) {
    int[] data = {2, 1, 5, 1, 3, 2};
    System.out.println(maxWindowSum(data, 3)); // 9
  }
}`,
};

export const prefixSumCode: SnippetSet = {
  python: `def build_prefix(values):
    # prefix[i] is the sum of the first i values.
    prefix = [0] * (len(values) + 1)
    for index, value in enumerate(values):
        prefix[index + 1] = prefix[index] + value
    return prefix

def range_sum(prefix, left, right):
    # Inclusive range [left, right].
    return prefix[right + 1] - prefix[left]

numbers = [3, 1, 4, 1, 5, 9]
prefix = build_prefix(numbers)
print(prefix)                 # [0, 3, 4, 8, 9, 14, 23]
print(range_sum(prefix, 1, 4))  # 11`,
  cpp: `#include <iostream>
#include <vector>
using namespace std;

vector<int> buildPrefix(const vector<int>& values) {
  vector<int> prefix(values.size() + 1, 0);
  for (int index = 0; index < (int)values.size(); index++) {
    prefix[index + 1] = prefix[index] + values[index];
  }
  return prefix;
}

int rangeSum(const vector<int>& prefix, int left, int right) {
  return prefix[right + 1] - prefix[left];
}

int main() {
  vector<int> numbers = {3, 1, 4, 1, 5, 9};
  vector<int> prefix = buildPrefix(numbers);
  cout << rangeSum(prefix, 1, 4) << endl; // 11
  return 0;
}`,
  java: `public class PrefixSum {
  static int[] buildPrefix(int[] values) {
    int[] prefix = new int[values.length + 1];
    for (int index = 0; index < values.length; index++) {
      prefix[index + 1] = prefix[index] + values[index];
    }
    return prefix;
  }

  static int rangeSum(int[] prefix, int left, int right) {
    return prefix[right + 1] - prefix[left];
  }

  public static void main(String[] args) {
    int[] numbers = {3, 1, 4, 1, 5, 9};
    int[] prefix = buildPrefix(numbers);
    System.out.println(rangeSum(prefix, 1, 4)); // 11
  }
}`,
};

export const frequencyCode: SnippetSet = {
  python: `from collections import Counter

def frequency_count(values):
    counts = {}
    for value in values:
        counts[value] = counts.get(value, 0) + 1
    return counts

numbers = [4, 2, 4, 7, 2, 4, 9]
counts = frequency_count(numbers)
print(counts)  # {4: 3, 2: 2, 7: 1, 9: 1}

# Python also has a ready-made helper:
print(Counter(numbers))`,
  cpp: `#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

unordered_map<int, int> frequencyCount(const vector<int>& values) {
  unordered_map<int, int> counts;
  for (int value : values) counts[value]++;
  return counts;
}

int main() {
  vector<int> numbers = {4, 2, 4, 7, 2, 4, 9};
  unordered_map<int, int> counts = frequencyCount(numbers);

  for (auto& entry : counts) {
    cout << entry.first << " appears " << entry.second << " times" << endl;
  }
  return 0;
}`,
  java: `import java.util.HashMap;
import java.util.Map;

public class FrequencyCount {
  static Map<Integer, Integer> frequencyCount(int[] values) {
    Map<Integer, Integer> counts = new HashMap<>();
    for (int value : values) {
      counts.put(value, counts.getOrDefault(value, 0) + 1);
    }
    return counts;
  }

  public static void main(String[] args) {
    int[] numbers = {4, 2, 4, 7, 2, 4, 9};
    System.out.println(frequencyCount(numbers)); // {2=2, 4=3, 7=1, 9=1}
  }
}`,
};

export const kadaneCode: SnippetSet = {
  python: `def max_subarray_sum(values):
    if not values:
        return 0

    current_sum = values[0]
    best_sum = values[0]

    for value in values[1:]:
        # Extend the current run, or start fresh at this value.
        current_sum = max(value, current_sum + value)
        best_sum = max(best_sum, current_sum)

    return best_sum

numbers = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
print(max_subarray_sum(numbers))  # 6 -> [4, -1, 2, 1]`,
  cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int maxSubarraySum(const vector<int>& values) {
  if (values.empty()) return 0;

  int currentSum = values[0];
  int bestSum = values[0];

  for (int index = 1; index < (int)values.size(); index++) {
    currentSum = max(values[index], currentSum + values[index]);
    bestSum = max(bestSum, currentSum);
  }
  return bestSum;
}

int main() {
  vector<int> numbers = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
  cout << maxSubarraySum(numbers) << endl; // 6
  return 0;
}`,
  java: `public class Kadane {
  static int maxSubarraySum(int[] values) {
    if (values.length == 0) return 0;

    int currentSum = values[0];
    int bestSum = values[0];

    for (int index = 1; index < values.length; index++) {
      currentSum = Math.max(values[index], currentSum + values[index]);
      bestSum = Math.max(bestSum, currentSum);
    }
    return bestSum;
  }

  public static void main(String[] args) {
    int[] numbers = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    System.out.println(maxSubarraySum(numbers)); // 6
  }
}`,
};

export const matrixCode: SnippetSet = {
  python: `matrix = [
    [10, 20, 30, 40],
    [50, 60, 70, 80],
    [90, 100, 110, 120],
]

def traverse_row_wise(grid):
    rows = len(grid)
    cols = len(grid[0])
    for row in range(rows):
        for col in range(cols):
            print(f"M[{row}][{col}] = {grid[row][col]}")

def traverse_column_wise(grid):
    rows = len(grid)
    cols = len(grid[0])
    for col in range(cols):
        for row in range(rows):
            print(f"M[{row}][{col}] = {grid[row][col]}")

traverse_row_wise(matrix)`,
  cpp: `#include <iostream>
#include <vector>
using namespace std;

void traverseRowWise(const vector<vector<int>>& matrix) {
  int rows = (int)matrix.size();
  int cols = (int)matrix[0].size();

  for (int row = 0; row < rows; row++) {
    for (int col = 0; col < cols; col++) {
      cout << "M[" << row << "][" << col << "] = " << matrix[row][col] << endl;
    }
  }
}

void traverseColumnWise(const vector<vector<int>>& matrix) {
  int rows = (int)matrix.size();
  int cols = (int)matrix[0].size();

  for (int col = 0; col < cols; col++) {
    for (int row = 0; row < rows; row++) {
      cout << "M[" << row << "][" << col << "] = " << matrix[row][col] << endl;
    }
  }
}

int main() {
  vector<vector<int>> matrix = {
      {10, 20, 30, 40},
      {50, 60, 70, 80},
      {90, 100, 110, 120},
  };
  traverseRowWise(matrix);
  return 0;
}`,
  java: `public class MatrixTraversal {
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
}`,
};
