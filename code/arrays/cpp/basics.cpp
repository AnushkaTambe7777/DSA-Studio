#include <iostream>
#include <vector>
using namespace std;

int main() {
  int singleScore = 92;                        // one value
  vector<int> scores = {92, 78, 85, 66, 90};   // many values

  cout << scores[0] << endl;    // 92 - first element
  cout << scores.back() << endl; // 90 - last element
  cout << scores.size() << endl; // 5
  return 0;
}
