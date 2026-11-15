import java.util.*;
public class FullStackImplementation {
  static class Stack<T> {
    private Object[] arr=new Object[4]; private int top=-1;
    public boolean isEmpty(){ return top==-1; }
    public int size(){ return top+1; }
    public void push(T x){ if(top==arr.length-1) arr=Arrays.copyOf(arr,arr.length*2); arr[++top]=x; }
    @SuppressWarnings("unchecked")
    public T pop(){ if(isEmpty()) throw new EmptyStackException(); T v=(T)arr[top]; arr[top--]=null; return v; }
    @SuppressWarnings("unchecked")
    public T peek(){ if(isEmpty()) throw new EmptyStackException(); return (T)arr[top]; }
  }
  public static void main(String[] args){
    Stack<Integer> st=new Stack<>(); for(int i=1;i<=6;i++) st.push(i*10);
    while(!st.isEmpty()) System.out.print(st.pop()+" "); System.out.println();
  }
}
