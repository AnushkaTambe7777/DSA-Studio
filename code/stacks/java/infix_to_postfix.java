import java.util.*;
public class InfixToPostfix {
  static int prec(char c){ if(c=='^') return 3; if(c=='*'||c=='/') return 2; if(c=='+'||c=='-') return 1; return -1; }
  static String infixToPostfix(String s){
    Deque<Character> st=new ArrayDeque<>(); StringBuilder out=new StringBuilder();
    for(char c: s.toCharArray()){
      if(Character.isLetterOrDigit(c)) out.append(c);
      else if(c=='(') st.push(c);
      else if(c==')'){ while(!st.isEmpty()&&st.peek()!='(') out.append(st.pop()); if(!st.isEmpty()) st.pop(); }
      else { while(!st.isEmpty()&&prec(st.peek())>=prec(c)) out.append(st.pop()); st.push(c); }
    }
    while(!st.isEmpty()) out.append(st.pop());
    return out.toString();
  }
  public static void main(String[] args){ System.out.println(infixToPostfix("a+b*(c^d-e)")); }
}
