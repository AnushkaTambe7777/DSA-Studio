import java.util.*;
public class BalancedParentheses {
  static boolean isBalanced(String s){
    Deque<Character> st=new ArrayDeque<>();
    for(char c: s.toCharArray()){
      if(c=='('||c=='{'||c=='[') st.push(c);
      else if(c==')'||c=='}'||c==']'){
        if(st.isEmpty()) return false;
        char t=st.pop();
        if((c==')'&&t!='(')||(c=='}'&&t!='{')||(c==']'&&t!='[')) return false;
      }
    }
    return st.isEmpty();
  }
  public static void main(String[] args){
    for(String s: new String[]{"{[()]}","((())","([)]",""}) System.out.println(s+" -> "+(isBalanced(s)?"balanced":"not balanced"));
  }
}
