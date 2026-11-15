import type { SnippetSet } from './types';

export const basicsCode: SnippetSet = {
  python: `# One variable stores one value.
score_one = 92

# A list stores many values under one name.
scores = [92, 78, 85, 66, 90]

print(scores[0])    # 92 - first element
print(scores[-1])   # 90 - last element
print(len(scores))  # 5  - number of elements`,
  cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
  int singleScore = 92;                        // one value
  vector<int> scores = {92, 78, 85, 66, 90};   // many values

  cout << scores[0] << endl;    // 92 - first element
  cout << scores.back() << endl; // 90 - last element
  cout << scores.size() << endl; // 5
  return 0;
}`,
  java: `public class ArrayBasics {
  public static void main(String[] args) {
    int singleScore = 92;                       // one value
    int[] scores = {92, 78, 85, 66, 90};        // many values

    System.out.println(scores[0]);              // 92
    System.out.println(scores[scores.length - 1]); // 90
    System.out.println(scores.length);          // 5
  }
}`,
};

export const memoryCode: SnippetSet = {
  python: `# A Python list is dynamic and stores references to objects.
# This model shows the address formula conceptually.
values = [10, 20, 30, 40]
base_address = 4096
element_size = 4  # hypothetical number of bytes per slot

for index, value in enumerate(values):
    address = base_address + index * element_size
    print(f"A[{index}] = {value} at address {address}")

# address = base + (index * element_size)`,
  cpp: `#include <iostream>
using namespace std;

int main() {
  int values[4] = {10, 20, 30, 40};
  int baseAddress = 4096;
  int elementSize = sizeof(int); // usually 4 bytes

  for (int index = 0; index < 4; index++) {
    int address = baseAddress + index * elementSize;
    cout << "A[" << index << "] = " << values[index]
         << " at address " << address << endl;
  }

  // address = baseAddress + (index * elementSize)
  return 0;
}`,
  java: `public class MemoryModel {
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
}`,
};

export const operationsCode: SnippetSet = {
  python: `def traverse(values):
    for index in range(len(values)):
        print(f"index={index}, value={values[index]}")

def access(values, index):
    if 0 <= index < len(values):
        return values[index]
    return None

def update(values, index, new_value):
    if 0 <= index < len(values):
        values[index] = new_value

def insert_at(values, index, value):
    values.append(0)                 # make room
    for position in range(len(values) - 1, index, -1):
        values[position] = values[position - 1]
    values[index] = value

def delete_at(values, index):
    for position in range(index, len(values) - 1):
        values[position] = values[position + 1]
    values.pop()`,
  cpp: `#include <iostream>
#include <vector>
using namespace std;

void traverse(const vector<int>& values) {
  for (int index = 0; index < (int)values.size(); index++) {
    cout << "index=" << index << ", value=" << values[index] << endl;
  }
}

int access(const vector<int>& values, int index) {
  if (index < 0 || index >= (int)values.size()) return -1;
  return values[index];
}

void update(vector<int>& values, int index, int newValue) {
  if (index >= 0 && index < (int)values.size()) {
    values[index] = newValue;
  }
}

void insertAt(vector<int>& values, int index, int value) {
  values.push_back(0);                       // make room
  for (int i = (int)values.size() - 1; i > index; i--) {
    values[i] = values[i - 1];               // shift right
  }
  values[index] = value;
}

void deleteAt(vector<int>& values, int index) {
  for (int i = index; i < (int)values.size() - 1; i++) {
    values[i] = values[i + 1];               // shift left
  }
  values.pop_back();
}`,
  java: `public class ArrayOperations {
  static void traverse(int[] values) {
    for (int index = 0; index < values.length; index++) {
      System.out.println("index=" + index + ", value=" + values[index]);
    }
  }

  static int access(int[] values, int index) {
    if (index < 0 || index >= values.length) return -1;
    return values[index];
  }

  static void update(int[] values, int index, int newValue) {
    if (index >= 0 && index < values.length) {
      values[index] = newValue;
    }
  }

  static int[] insertAt(int[] values, int index, int value) {
    int[] result = new int[values.length + 1];
    for (int i = 0; i < index; i++) result[i] = values[i];
    result[index] = value;
    for (int i = index; i < values.length; i++) result[i + 1] = values[i];
    return result;
  }

  static int[] deleteAt(int[] values, int index) {
    int[] result = new int[values.length - 1];
    for (int i = 0; i < index; i++) result[i] = values[i];
    for (int i = index + 1; i < values.length; i++) result[i - 1] = values[i];
    return result;
  }
}`,
};
