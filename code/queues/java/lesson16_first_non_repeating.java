static String firstNonRepeating(String s){
  int[] freq=new int[26]; Queue<Character> q=new ArrayDeque<>(); StringBuilder out=new StringBuilder();
  for(char c: s.toCharArray()){ freq[c-'a']++; q.offer(c); while(!q.isEmpty() && freq[q.peek()-'a']>1) q.poll(); out.append(q.isEmpty()? '#' : q.peek()); }
  return out.toString();
}
