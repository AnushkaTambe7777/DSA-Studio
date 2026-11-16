import java.util.*;

public class Main {
  public static void main(String[] args) {
    Map<Character, List<Character>> adj = new TreeMap<>();
    for (char c : "ABCDEF".toCharArray()) adj.put(c, new ArrayList<>());
    char[][] edges = {{'A','B'},{'A','C'},{'B','D'},{'C','D'},{'D','E'},{'E','F'}};
    for (char[] e : edges) {
      adj.get(e[0]).add(e[1]);
      adj.get(e[1]).add(e[0]);
    }
    adj.forEach((u, vs) -> System.out.println(u + " -> " + vs));
  }
}
