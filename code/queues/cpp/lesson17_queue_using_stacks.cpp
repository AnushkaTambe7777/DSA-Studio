class MyQueue { stack<int> inS,outS; void move(){ if(outS.empty()) while(!inS.empty()){outS.push(inS.top()); inS.pop();} } public:
  void push(int x){ inS.push(x); }
  int pop(){ move(); int x=outS.top(); outS.pop(); return x; }
  int peek(){ move(); return outS.top(); }
  bool empty(){ return inS.empty() && outS.empty(); }
};
