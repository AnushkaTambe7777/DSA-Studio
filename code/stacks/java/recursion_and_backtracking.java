import java.util.*;
public class RecursionAndBacktracking {
  static void backtrack(int[] a,int i,List<Integer> cur,List<List<Integer>> out){
    if(i==a.length){ out.add(new ArrayList<>(cur)); return; }
    backtrack(a,i+1,cur,out);
    cur.add(a[i]); backtrack(a,i+1,cur,out); cur.remove(cur.size()-1);
  }
  static List<List<Integer>> subsets(int[] a){ List<List<Integer>> out=new ArrayList<>(); backtrack(a,0,new ArrayList<>(),out); return out; }
  public static void main(String[] args){ System.out.println(subsets(new int[]{1,2,3})); }
}
