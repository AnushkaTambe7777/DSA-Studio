import type { VizStep } from '../types';
import { parseNumArray, qNode, queueStep } from './engine';

export function buildGraphBFSSteps(input: string): VizStep[] {
  // format: 0:1,2;1:0,3;2:0,3;3:1,2 or default
  const adj: Record<number, number[]> = {};
  if (input.includes(':')) {
    input.split(';').map(s=>s.trim()).filter(Boolean).forEach(part => { const [l,r] = part.split(':'); const u = Number(l.trim()); adj[u] = (r||'').split(',').map(x=>Number(x.trim())).filter(x=>Number.isFinite(x)); });
  } else {
    Object.assign(adj, {0:[1,2],1:[0,3,4],2:[0,4],3:[1,5],4:[1,2,5],5:[3,4]});
  }
  const keys = Object.keys(adj).map(Number).sort((a,b)=>a-b);
  const start = keys[0] ?? 0; const visited = new Set<number>([start]); const q: number[] = [start]; const order: number[] = []; const steps: VizStep[] = [];
  const inp = keys.map(k=>`${k}:[${(adj[k]||[]).join(',')}]`).join(' ');
  const treeLevels = () => [q.map(v=>qNode(v,'active')), order.map(v=>qNode(v,'found'))];
  steps.push(queueStep({ queue: q.map(v=>qNode(v,'active')), queueKind: 'linear', frontIndex: 0, rearIndex: 0, treeLevels: treeLevels(), message: `BFS from node ${start}: enqueue start and mark visited.`, operation: 'Initialize', inputSummary: inp, stats: [{ label: 'Start', value: start }, { label: 'Queue', value: `[${q.join(', ')}]` }, { label: 'Visited', value: `[${[...visited].join(', ')}]` }, { label: 'Order', value: '[]' }] }));
  while (q.length) {
    const u = q.shift()!; order.push(u);
    steps.push(queueStep({ queue: q.map(v=>qNode(v)), queueKind: 'linear', frontIndex: q.length?0:null, rearIndex: q.length?q.length-1:null, treeLevels: treeLevels(), message: `Dequeue ${u} and visit it. Explore neighbors.`, operation: 'Dequeue/Visit', inputSummary: inp, stats: [{ label: 'Current', value: u }, { label: 'Queue', value: `[${q.join(', ')}]` }, { label: 'Visited', value: `[${[...visited].sort((a,b)=>a-b).join(', ')}]` }, { label: 'Order', value: `[${order.join(', ')}]` }], output: [...order] }));
    for (const v of (adj[u] || [])) {
      if (!visited.has(v)) { visited.add(v); q.push(v); steps.push(queueStep({ queue: q.map(x=>qNode(x, x===v?'active':'default')), queueKind: 'linear', frontIndex: 0, rearIndex: q.length-1, treeLevels: treeLevels(), message: `Neighbor ${v} of ${u} not visited: mark visited and enqueue.`, operation: 'Enqueue neighbor', inputSummary: inp, stats: [{ label: 'Edge', value: `${u}→${v}` }, { label: 'Queue', value: `[${q.join(', ')}]` }, { label: 'Visited', value: `[${[...visited].sort((a,b)=>a-b).join(', ')}]` }], output: [...order] })); }
    }
  }
  steps.push(queueStep({ queue: [], queueKind: 'linear', treeLevels: [order.map(v=>qNode(v,'found'))], message: `BFS complete. Traversal order: [${order.join(', ')}].`, operation: 'Finalize', inputSummary: inp, stats: [{ label: 'Order', value: `[${order.join(', ')}]` }], output: order, done: true, found: true }));
  return steps;
}

export function buildMonotonicSchedulingSteps(input: string): VizStep[] {
  // demonstrate monotonic queue concept + simple priority scheduling by priority
  const parts = input.split('|');
  const arr = parseNumArray(parts[0] || '');
  const valsIn = arr.length ? arr : [4, 2, 6, 1, 5, 3];
  // part 1: monotonic decreasing queue over array (like window max concept generalized)
  const dq: number[] = []; const steps: VizStep[] = [];
  const inp = `[${valsIn.join(', ')}]`;
  steps.push(queueStep({ queue: [], queueKind: 'deque', message: 'Monotonic queue maintains elements in monotonic order to answer range max/min efficiently. Also used in priority-based scheduling to pick best candidate.', operation: 'Initialize', inputSummary: inp, stats: [{ label: 'Array', value: `[${valsIn.join(', ')}]` }, { label: 'Deque', value: '[]' }] }));
  for (let i = 0; i < valsIn.length; i++) {
    while (dq.length && dq[dq.length - 1] < valsIn[i]) { const r = dq.pop()!; steps.push(queueStep({ queue: dq.map(v=>qNode(v)), queueKind: 'deque', frontIndex: dq.length?0:null, rearIndex: dq.length?dq.length-1:null, message: `Remove ${r} from REAR (breaks decreasing monotonicity vs ${valsIn[i]}).`, operation: 'Maintain monotonic', inputSummary: inp, stats: [{ label: 'i', value: i }, { label: 'Current', value: valsIn[i] }, { label: 'Deque', value: `[${dq.join(', ')}]` }] })); }
    dq.push(valsIn[i]);
    steps.push(queueStep({ queue: dq.map((v,j)=>qNode(v, j===0?'found': j===dq.length-1?'active':'default')), queueKind: 'deque', frontIndex: 0, rearIndex: dq.length-1, message: `Push ${valsIn[i]}. FRONT ${dq[0]} is current maximum candidate.`, operation: 'Push/Query', inputSummary: inp, stats: [{ label: 'i', value: i }, { label: 'Current', value: valsIn[i] }, { label: 'Deque', value: `[${dq.join(', ')}]` }, { label: 'Max candidate', value: dq[0] }] }));
  }
  // scheduling demo
  const tasks = valsIn.map((v,i)=>({id:`T${i+1}`, p:v})).sort((a,b)=>b.p-a.p);
  steps.push(queueStep({ queue: tasks.map(t=>qNode(t.id,'default',{priority:t.p, label:`p${t.p}`})), queueKind: 'priority', frontIndex: 0, rearIndex: tasks.length-1, message: 'Priority-based scheduling: tasks ordered by priority; highest-priority task served next.', operation: 'Schedule', inputSummary: inp, stats: [{ label: 'Order', value: tasks.map(t=>`${t.id}(p${t.p})`).join(', ') }], output: tasks.map(t=>t.id) }));
  const first = tasks[0];
  steps.push(queueStep({ queue: tasks.slice(1).map(t=>qNode(t.id,'default',{priority:t.p, label:`p${t.p}`})), queueKind: 'priority', frontIndex: tasks.length>1?0:null, rearIndex: tasks.length>1?tasks.length-2:null, message: `Serve ${first.id} with highest priority ${first.p}, then continue by priority.`, operation: 'Serve task', inputSummary: inp, stats: [{ label: 'Served', value: `${first.id} (p${first.p})` }], output: tasks.map(t=>t.id), done: true, found: true }));
  return steps;
}