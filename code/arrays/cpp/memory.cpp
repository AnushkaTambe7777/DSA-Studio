#include <iostream>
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
}
