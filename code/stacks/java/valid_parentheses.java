import java.util.*;
public class ValidParentheses {
  public static boolean isValid(String s){
    Deque<Character> st=new ArrayDeque<>();
    for(char c: s.toCharArray()){
      if(c=='(') st.push(')');
      else if(c=='{') st.push('}');
      else if(c=='[') st.push(']');
      else if(st.isEmpty()||st.pop()!=c) return false;
    }
    return st.isEmpty();
  }
  public static void main(String[] args){ System.out.println(isValid("()[]{}")+" "+isValid("(]")); }
}
