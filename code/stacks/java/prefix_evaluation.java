import java.util.*;
public class PrefixEvaluation {
  static int evalPrefix(String expr){
    String[] toks=expr.trim().split("\\s+");
    Deque<Integer> st=new ArrayDeque<>();
    for(int i=toks.length-1;i>=0;i--){
      String tok=toks[i];
      if("+-*/".contains(tok)){
        int a=st.pop(), b=st.pop();
        switch(tok){ case "+": st.push(a+b); break; case "-": st.push(a-b); break; case "*": st.push(a*b); break; default: st.push(a/b); }
      } else st.push(Integer.parseInt(tok));
    }
    return st.peek();
  }
  public static void main(String[] args){ System.out.println(evalPrefix("- + * 2 3 5 / 8 4")); }
}
