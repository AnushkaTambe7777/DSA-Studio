#include <iostream>
#include <stack>
#include <vector>
using namespace std;

// Types of stacks: fixed-size (array), dynamic (linked list / STL)
int main(){
  // Dynamic stack using STL
  stack<int> dynamicSt;
  for(int i=1;i<=5;i++) dynamicSt.push(i*10);
  // Fixed-size stack concept
  const int CAP=3; int arr[CAP]; int top=-1;
  auto pushFixed=[&](int x){ if(top<CAP-1) arr[++top]=x; else cout<<"Overflow\n"; };
  pushFixed(1); pushFixed(2); pushFixed(3); pushFixed(4);
  cout << "Dynamic top: " << dynamicSt.top() << "\n";
  return 0;
}
