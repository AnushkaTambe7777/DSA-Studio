#include <iostream>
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
}
