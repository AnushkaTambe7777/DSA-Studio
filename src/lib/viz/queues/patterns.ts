import type { QueueNode, VizStep } from '../types';
import { cloneGrid, parseNumArray, qNode, queueStep } from './engine';

const parseK = (input: string) => {
  const parts = input.split(/k\s*=\s*/i);
  const arr = parseNumArray(parts[0] || '');
  const k = Math.max(1, Math.trunc(Number((parts[1] || '').trim()) || 3));
  return { arr: arr.length ? arr : [1, 3, -1, -3, 5, 3, 6, 7], k };
};

export function buildSlidingWindowMaxSteps(input: string): VizStep[] {
  const { arr, k } = parseK(input || '1,3,-1,-3,5,3,6,7; k=3');
  const kk = Math.min(k, arr.length);
  const dq: number[] = []; const res: number[] = []; const steps: VizStep[] = [];
  const inp = `[${arr.join(', ')}], k=${kk}`;
  steps.push(queueStep({ queue: [], queueKind: 'deque', message: `Sliding window maximum, k=${kk}. Use deque to keep indices of useful elements in decreasing order of values.`, operation: 'Initialize', inputSummary: inp, stats: [{ label: 'i', value: '-' }, { label: 'Window', value: '-' }, { label: 'Maxes', value: '[]' }] }));
  for (let i = 0; i < arr.length; i++) {
    while (dq.length && dq[0] <= i - kk) { const out = dq.shift()!; steps.push(queueStep({ queue: dq.map(idx=>qNode(arr[idx], 'default', { label: String(idx) })), queueKind: 'deque', frontIndex: dq.length?0:null, rearIndex: dq.length?dq.length-1:null, message: `Remove index ${out} from FRONT (out of window).`, operation: 'Remove out-of-window', inputSummary: inp, stats: [{ label: 'i', value: i }, { label: 'Removed idx', value: out }, { label: 'Deque(idx)', value: `[${dq.join(', ')}]` }] })); }
    while (dq.length && arr[dq[dq.length - 1]] < arr[i]) { const out = dq.pop()!; steps.push(queueStep({ queue: dq.map(idx=>qNode(arr[idx], 'default', { label: String(idx) })), queueKind: 'deque', frontIndex: dq.length?0:null, rearIndex: dq.length?dq.length-1:null, message: `Pop index ${out} from REAR since arr[${out}]=${arr[out]} < arr[${i}]=${arr[i]}.`, operation: 'Pop smaller', inputSummary: inp, stats: [{ label: 'i', value: i }, { label: 'Current', value: arr[i] }, { label: 'Deque(idx)', value: `[${dq.join(', ')}]` }] })); }
    dq.push(i);
    steps.push(queueStep({ queue: dq.map((idx,j)=>qNode(arr[idx], j===0?'found':j===dq.length-1?'active':'default', { label: String(idx) })), queueKind: 'deque', frontIndex: dq.length?0:null, rearIndex: dq.length?dq.length-1:null, message: `Push index ${i} (value ${arr[i]}) to REAR.`, operation: 'Push index', inputSummary: inp, stats: [{ label: 'i', value: i }, { label: 'Current', value: arr[i] }, { label: 'Deque(idx)', value: `[${dq.join(', ')}]` }, { label: 'Deque(vals)', value: `[${dq.map(x=>arr[x]).join(', ')}]` }] }));
    if (i >= kk - 1) { res.push(arr[dq[0]]); steps.push(queueStep({ queue: dq.map((idx,j)=>qNode(arr[idx], j===0?'found':'default', { label: String(idx) })), queueKind: 'deque', frontIndex: 0, rearIndex: dq.length-1, message: `Window [${i-kk+1}..${i}] max is arr[${dq[0]}]=${arr[dq[0]]}.`, operation: 'Window max', inputSummary: inp, stats: [{ label: 'Window', value: `[${arr.slice(i-kk+1,i+1).join(', ')}]` }, { label: 'Max', value: arr[dq[0]] }, { label: 'Maxes', value: `[${res.join(', ')}]` }], output: [...res] })); }
  }
  steps.push(queueStep({ queue: dq.map(idx=>qNode(arr[idx],'default',{label:String(idx)})), queueKind: 'deque', frontIndex: dq.length?0:null, rearIndex: dq.length?dq.length-1:null, message: `Done. Sliding window maximums: [${res.join(', ')}].`, operation: 'Finalize', inputSummary: inp, output: res, done: true, found: true }));
  return steps;
}

export function buildFirstNegativeSteps(input: string): VizStep[] {
  const { arr, k } = parseK(input || '12,-1,-7,8,-15,30,16,28; k=3');
  const kk = Math.min(k, arr.length);
  const q: number[] = []; const res: (number|string)[] = []; const steps: VizStep[] = [];
  const inp = `[${arr.join(', ')}], k=${kk}`;
  steps.push(queueStep({ queue: [], queueKind: 'linear', message: `First negative in every window of size ${kk}. Store indices of negative elements in a queue.`, operation: 'Initialize', inputSummary: inp, stats: [{ label: 'Maxes', value: '[]' }] }));
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < 0) { q.push(i); steps.push(queueStep({ queue: q.map(idx=>qNode(arr[idx],'active',{label:String(idx)})), queueKind: 'linear', frontIndex: q.length?0:null, rearIndex: q.length?q.length-1:null, message: `arr[${i}]=${arr[i]} is negative; enqueue index ${i}.`, operation: 'Enqueue negative', inputSummary: inp, stats: [{ label: 'i', value: i }, { label: 'Value', value: arr[i] }, { label: 'Queue(idx)', value: `[${q.join(', ')}]` }] })); }
    if (i >= kk - 1) {
      while (q.length && q[0] <= i - kk) { const out = q.shift()!; steps.push(queueStep({ queue: q.map(idx=>qNode(arr[idx],'default',{label:String(idx)})), queueKind: 'linear', frontIndex: q.length?0:null, rearIndex: q.length?q.length-1:null, message: `Index ${out} out of window; dequeue.`, operation: 'Remove out-of-window', inputSummary: inp, stats: [{ label: 'Window', value: `[${arr.slice(i-kk+1,i+1).join(', ')}]` }, { label: 'Queue(idx)', value: `[${q.join(', ')}]` }] })); }
      const ans = q.length ? arr[q[0]] : 0; res.push(ans);
      steps.push(queueStep({ queue: q.map((idx,j)=>qNode(arr[idx], j===0?'found':'default',{label:String(idx)})), queueKind: 'linear', frontIndex: q.length?0:null, rearIndex: q.length?q.length-1:null, message: `Window [${arr.slice(i-kk+1,i+1).join(', ')}]: first negative is ${ans}.`, operation: 'Window answer', inputSummary: inp, stats: [{ label: 'Window', value: `[${arr.slice(i-kk+1,i+1).join(', ')}]` }, { label: 'Answer', value: ans }, { label: 'Output', value: `[${res.join(', ')}]` }], output: [...res] }));
    }
  }
  steps.push(queueStep({ queue: q.map(idx=>qNode(arr[idx])), queueKind: 'linear', frontIndex: q.length?0:null, rearIndex: q.length?q.length-1:null, message: `Done. Output: [${res.join(', ')}]`, operation: 'Finalize', inputSummary: inp, output: res, done: true, found: true }));
  return steps;
}

export function buildRottenOrangesSteps(input: string): VizStep[] {
  let grid = [[2,1,1],[1,1,0],[0,1,1]];
  try { if (input.trim().startsWith('[')) grid = JSON.parse(input); } catch { /* default */ }
  const g = cloneGrid(grid); const R = g.length, C = g[0]?.length ?? 0;
  const q: [number,number,number][] = []; let fresh = 0;
  for (let r=0;r<R;r++) for (let c=0;c<C;c++){ if(g[r][c]===2) q.push([r,c,0]); else if(g[r][c]===1) fresh++; }
  const steps: VizStep[] = []; const inp = JSON.stringify(grid);
  const gs = () => g.map(row=>row.map(v=>v===2?'R':v===1?'F':'E'));
  const st = () => g.map(row=>row.map(v=>v===2?'found':v===1?'active':'eliminated' as any));
  steps.push(queueStep({ queue: q.map(([r,c])=>qNode(`(${r},${c})`,'found')), queueKind: 'linear', frontIndex: q.length?0:null, rearIndex: q.length?q.length-1:null, grid: gs(), gridStates: st(), message: `Multi-source BFS: enqueue all rotten oranges. Fresh=${fresh}.`, operation: 'Initialize', inputSummary: inp, stats: [{ label: 'Fresh', value: fresh }, { label: 'Queue size', value: q.length }, { label: 'Minutes', value: 0 }] }));
  let minutes = 0; const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  while (q.length) {
    const [r,c,t] = q.shift()!; minutes = Math.max(minutes, t);
    for (const [dr,dc] of dirs) { const nr=r+dr,nc=c+dc; if(nr>=0&&nr<R&&nc>=0&&nc<C&&g[nr][nc]===1){ g[nr][nc]=2; fresh--; q.push([nr,nc,t+1]); steps.push(queueStep({ queue: q.map(([rr,cc])=>qNode(`(${rr},${cc})`)), queueKind: 'linear', frontIndex: q.length?0:null, rearIndex: q.length?q.length-1:null, grid: gs(), gridStates: g.map((row,ri)=>row.map((v,ci)=> ri===nr&&ci===nc?'swap': v===2?'found': v===1?'active':'eliminated' as any)), highlightCells: [{row:nr,col:nc,state:'swap'}], message: `Minute ${t+1}: rotten (${r},${c}) rots (${nr},${nc}). Enqueue neighbor.`, operation: 'Rot neighbor', inputSummary: inp, stats: [{ label: 'From', value: `(${r},${c})` }, { label: 'To', value: `(${nr},${nc})` }, { label: 'Fresh left', value: fresh }, { label: 'Minutes', value: t+1 }, { label: 'Queue size', value: q.length }] })); } }
  }
  const ans = fresh === 0 ? minutes : -1;
  steps.push(queueStep({ queue: [], queueKind: 'linear', grid: gs(), gridStates: st(), message: fresh===0 ? `All oranges rotten in ${ans} minutes.` : `Impossible: ${fresh} fresh orange(s) remain. Return -1.`, operation: 'Finalize', inputSummary: inp, stats: [{ label: 'Fresh left', value: fresh }, { label: 'Minutes', value: ans }], output: ans, done: true, found: fresh===0 }));
  return steps;
}

export function buildLevelOrderSteps(input: string): VizStep[] {
  const arr = parseNumArray(input);
  const valsIn = arr.length ? arr : [1,2,3,4,5,6,7];
  const nodes = valsIn.map((v) => qNode(v));
  // build levels view for a complete binary tree array
  const levels: QueueNode[][] = []; let i=0, size=1;
  while (i < nodes.length) { const lvl = nodes.slice(i, i+size).map(n=>({...n})); if(lvl.length) levels.push(lvl); i+=size; size*=2; }
  const q: number[] = valsIn.length ? [0] : []; const out: number[][] = []; const steps: VizStep[] = [];
  const inp = `[${valsIn.join(', ')}]`;
  steps.push(queueStep({ queue: q.map(idx=>qNode(valsIn[idx])), queueKind: 'linear', frontIndex: q.length?0:null, rearIndex: q.length?q.length-1:null, treeLevels: levels.map(l=>l.map(n=>({...n,state:'default'}))), message: 'Level order traversal (BFS): enqueue root, then process level by level.', operation: 'Initialize', inputSummary: inp, stats: [{ label: 'Queue', value: `[${q.map(x=>valsIn[x]).join(', ')}]` }, { label: 'Output', value: '[]' }] }));
  let qi = 0;
  while (qi < q.length) {
    const levelSize = q.length - qi; const levelVals: number[] = [];
    for (let j=0;j<levelSize;j++) {
      const idx = q[qi++]; levelVals.push(valsIn[idx]);
      const l = 2*idx+1, r = 2*idx+2;
      if (l < valsIn.length) q.push(l);
      if (r < valsIn.length) q.push(r);
      steps.push(queueStep({ queue: q.slice(qi).map(x=>qNode(valsIn[x])), queueKind: 'linear', frontIndex: (q.length-qi)>0?0:null, rearIndex: (q.length-qi)>0?(q.length-qi-1):null, treeLevels: levels.map(lv=>lv.map(n=>({...n,state: valsIn[idx]===n.value?'active':'default'}))), message: `Visit node ${valsIn[idx]}; enqueue its children if present.`, operation: 'Visit node', inputSummary: inp, stats: [{ label: 'Visited', value: valsIn[idx] }, { label: 'Level so far', value: `[${levelVals.join(', ')}]` }, { label: 'Queue', value: `[${q.slice(qi).map(x=>valsIn[x]).join(', ')}]` }] }));
    }
    out.push(levelVals);
    steps.push(queueStep({ queue: q.slice(qi).map(x=>qNode(valsIn[x])), queueKind: 'linear', frontIndex: (q.length-qi)>0?0:null, rearIndex: (q.length-qi)>0?(q.length-qi-1):null, treeLevels: levels, message: `Completed level: [${levelVals.join(', ')}].`, operation: 'Level complete', inputSummary: inp, stats: [{ label: 'Levels', value: JSON.stringify(out) }], output: JSON.stringify(out) }));
  }
  steps.push(queueStep({ queue: [], queueKind: 'linear', treeLevels: levels, message: `Done. Level order: ${JSON.stringify(out)}.`, operation: 'Finalize', inputSummary: inp, output: JSON.stringify(out), done: true, found: true }));
  return steps;
}

export function buildCircularTourSteps(input: string): VizStep[] {
  // input: gas=1,2,3,4,5; cost=3,4,5,1,2
  const gasM = /gas\s*=\s*([-\d,\s]+)/i.exec(input); const costM = /cost\s*=\s*([-\d,\s]+)/i.exec(input);
  const gas = gasM ? parseNumArray(gasM[1]) : [1,2,3,4,5];
  const cost = costM ? parseNumArray(costM[1]) : [3,4,5,1,2];
  const n = Math.max(gas.length, cost.length);
  while (gas.length < n) gas.push(0); while (cost.length < n) cost.push(0);
  let start = 0, tank = 0, deficit = 0; const steps: VizStep[] = [];
  const inp = `gas=[${gas.join(',')}], cost=[${cost.join(',')}]`;
  steps.push(queueStep({ queue: gas.map((g,i)=>qNode(`${g}/${cost[i]}`, 'default', { label: `S${i}` })), queueKind: 'circular', queueCapacity: n, frontIndex: 0, rearIndex: n-1, message: 'Circular tour: find starting station to complete circuit (gas-cost balance).', operation: 'Initialize', inputSummary: inp, stats: [{ label: 'start', value: 0 }, { label: 'tank', value: 0 }, { label: 'deficit', value: 0 }] }));
  for (let i = 0; i < n; i++) {
    const gain = gas[i] - cost[i]; tank += gain;
    steps.push(queueStep({ queue: gas.map((g,j)=>qNode(`${g}/${cost[j]}`, j===i?'active': j===start?'compare':'default', { label: `S${j}` })), queueKind: 'circular', queueCapacity: n, frontIndex: start, rearIndex: (start + n - 1) % n, message: `Station ${i}: gain gas-cost = ${gas[i]}-${cost[i]} = ${gain}, tank=${tank}.`, operation: 'Visit station', inputSummary: inp, stats: [{ label: 'i', value: i }, { label: 'gain', value: gain }, { label: 'tank', value: tank }, { label: 'start', value: start }, { label: 'deficit', value: deficit }] }));
    if (tank < 0) { deficit += tank; start = i + 1; tank = 0; steps.push(queueStep({ queue: gas.map((g,j)=>qNode(`${g}/${cost[j]}`, j===start%n?'active':'default', { label: `S${j}` })), queueKind: 'circular', queueCapacity: n, frontIndex: start < n ? start : 0, rearIndex: n-1, message: `Tank negative: cannot start from previous range. Move start to ${start}, accumulate deficit ${deficit}.`, operation: 'Reset start', inputSummary: inp, stats: [{ label: 'new start', value: start }, { label: 'tank', value: 0 }, { label: 'deficit', value: deficit }] })); }
  }
  const possible = (deficit + tank) >= 0 && start < n;
  const ans = possible ? start : -1;
  steps.push(queueStep({ queue: gas.map((g,j)=>qNode(`${g}/${cost[j]}`, j===ans?'found':'default', { label: `S${j}` })), queueKind: 'circular', queueCapacity: n, frontIndex: ans >= 0 ? ans : 0, rearIndex: n-1, message: possible ? `Total surplus >= deficit. Start at station ${ans}.` : `Total gas < total cost. Tour not possible (-1).`, operation: 'Finalize', inputSummary: inp, stats: [{ label: 'start', value: ans }, { label: 'total', value: deficit + tank }], output: ans, done: true, found: possible }));
  return steps;
}