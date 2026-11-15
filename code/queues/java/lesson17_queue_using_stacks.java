class MyQueue { Deque<Integer> inS=new ArrayDeque<>(), outS=new ArrayDeque<>();
  private void move(){ if(outS.isEmpty()) while(!inS.isEmpty()) outS.push(inS.pop()); }
  public void push(int x){ inS.push(x); }
  public int pop(){ move(); return outS.pop(); }
  public int peek(){ move(); return outS.peek(); }
  public boolean empty(){ return inS.isEmpty() && outS.isEmpty(); }
}
