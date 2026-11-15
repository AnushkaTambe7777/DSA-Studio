import java.util.*;
public class InfixToPrefix {
  static int prec(char c){ if(c=='^') return 3; if(c=='*'||c=='/') return 2; if(c=='+'||c=='-') return 1; return -1; }
  static String infixToPostfix(String s){
    Deque<Character> st=new ArrayDeque<>(); StringBuilder out=new StringBuilder();
    for(char c: s.toCharArray()){
      if(Character.isLetterOrDigit(c)) out.append(c);
      else if(c=='(') st.push(c);
      else if(c==')'){ while(!st.isEmpty()&&st.peek()!='(') out.append(st.pop()); if(!st.isEmpty()) st.pop(); }
      else { while(!st.isEmpty() && (prec(st.peek())>prec(c) || (prec(st.peek())==prec(c)&&c=='^'))) out.append(st.pop()); st.push(c); }
    }
    while(!st.isEmpty()) out.append(st.pop());
    return out.toString();
  }
  static String infixToPrefix(String s){
    StringBuilder rev=new StringBuilder(s).reverse();
    for(int i=0;i<rev.length();i++){ if(rev.charAt(i)=='(') rev.setCharAt(i,')'); else if(rev.charAt(i)==')') rev.setCharAt(i,'('); }
    return new StringBuilder(infixToPostfix(rev.toString())).reverse().toString();
  }
  public static void main(String[] args){ System.out.println(infixToPrefix("(a-b/c)*(a/k-l)")); }
}
