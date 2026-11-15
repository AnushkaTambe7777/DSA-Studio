string firstNonRepeating(string s){
  vector<int> freq(26,0); queue<char> q; string out;
  for(char c: s){ freq[c-'a']++; q.push(c); while(!q.empty() && freq[q.front()-'a']>1) q.pop(); out += q.empty()? '#' : q.front(); }
  return out;
}
