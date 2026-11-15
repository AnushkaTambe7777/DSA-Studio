#include <iostream>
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
}
