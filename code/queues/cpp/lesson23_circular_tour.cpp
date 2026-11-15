int canCompleteCircuit(vector<int>& gas, vector<int>& cost){
  int start=0,tank=0,deficit=0,n=gas.size();
  for(int i=0;i<n;i++){ tank += gas[i]-cost[i]; if(tank<0){ deficit += tank; start=i+1; tank=0; } }
  return (tank+deficit>=0)? start : -1;
}
