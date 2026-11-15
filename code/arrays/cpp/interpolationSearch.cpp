#include <iostream>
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
}
