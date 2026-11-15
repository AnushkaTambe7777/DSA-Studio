import java.util.*;
public class PostfixEvaluation {
  static int evalPostfix(String expr){
    Deque<Integer> st=new ArrayDeque<>();
    for(String tok: expr.trim().split("\\s+")){
      if("+-*/".contains(tok)){
        int b=st.pop(), a=st.pop();
        switch(tok){ case "+": st.push(a+b); break; case "-": st.push(a-b); break; case "*": st.push(a*b); break; default: st.push(a/b); }
      } else st.push(Integer.parseInt(tok));
    }
    return st.peek();
  }
  public static void main(String[] args){
    System.out.println(evalPostfix("2 3 1 * + 9 -")); System.out.println(evalPostfix("5 1 2 + 4 * + 3 -")); }
}
