import java.util.*;
public class ReverseString {
  static String reverseString(String s){
    Deque<Character> st=new ArrayDeque<>();
    for(char c: s.toCharArray()) st.push(c);
    StringBuilder out=new StringBuilder();
    while(!st.isEmpty()) out.append(st.pop());
    return out.toString();
  }
  public static void main(String[] args){
    System.out.println(reverseString("hello")); System.out.println(reverseString("DSA Studio")); }
}
