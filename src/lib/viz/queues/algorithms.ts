import type { VizStep } from '../types';
import { fmtQ, parseNumArray, qNode, queueStep } from './engine';

const lin = (q: (number | string)[], msg: string, op: string, input: string, extra?: Partial<Parameters<typeof queueStep>[0]>) =>
  queueStep({ queue: q.map((v, i) => qNode(v, (extra as any)?._states?.[i] ?? 'default')), queueKind: 'linear', frontIndex: q.length ? 0 : null, rearIndex: q.length ? q.length - 1 : null, message: msg, operation: op, inputSummary: input, ...extra, stats: extra?.stats ?? [{ label: 'Queue', value: fmtQ(q) }] });

export function buildReverseQueueSteps(input: string): VizStep[] {
  const arr = parseNumArray(input);
  const items = arr.length ? arr : [10, 20, 30, 40];
  const q = [...items]; const stack: number[] = []; const steps: VizStep[] = [];
  steps.push(lin(q, `Queue: [${q.join(', ')}]. Reverse using an auxiliary stack.`, 'Initialize', items.join(', '), { stats: [{ label: 'Queue', value: fmtQ(q) }, { label: 'Stack', value: '[]' }] }));
  while (q.length) {
    const x = q.shift()!; stack.push(x);
    steps.push(lin(q, `Dequeue ${x} from FRONT and push onto stack.`, 'Dequeue→Push', items.join(', '), { stats: [{ label: 'Moved', value: x }, { label: 'Queue', value: fmtQ(q) }, { label: 'Stack', value: `[${stack.join(', ')}]` }] }));
  }
  while (stack.length) {
    const x = stack.pop()!; q.push(x);
    steps.push(lin(q, `Pop ${x} from stack and enqueue to REAR.`, 'Pop→Enqueue', items.join(', '), { stats: [{ label: 'Moved', value: x }, { label: 'Queue', value: fmtQ(q) }, { label: 'Stack', value: `[${stack.join(', ')}]` }] }));
  }
  steps.push(lin(q, `Done. Reversed queue: [${q.join(', ')}].`, 'Finalize', items.join(', '), { stats: [{ label: 'Result', value: `[${q.join(', ')}]` }], output: q, done: true, found: true }));
  return steps;
}

export function buildReverseKSteps(input: string): VizStep[] {
  const parts = input.split(/k\s*=\s*/i);
  const arr = parseNumArray(parts[0] || '');
  const k = Math.max(0, Math.trunc(Number((parts[1] || '').trim()) || 3));
  const items = arr.length ? arr : [1, 2, 3, 4, 5];
  const kk = Math.min(k, items.length);
  const q = [...items]; const stack: number[] = []; const steps: VizStep[] = [];
  const inp = `${items.join(', ')}; k=${kk}`;
  steps.push(lin(q, `Reverse first k=${kk} elements of queue [${q.join(', ')}] using a stack; keep rest same.`, 'Initialize', inp));
  for (let i = 0; i < kk; i++) { const x = q.shift()!; stack.push(x); steps.push(lin(q, `Dequeue ${x} (first k) and push to stack.`, 'Dequeue→Push', inp, { stats: [{ label: 'i', value: i + 1 }, { label: 'Queue', value: fmtQ(q) }, { label: 'Stack', value: `[${stack.join(', ')}]` }] })); }
  while (stack.length) { const x = stack.pop()!; q.push(x); steps.push(lin(q, `Pop ${x} from stack and enqueue to REAR.`, 'Pop→Enqueue', inp, { stats: [{ label: 'Queue', value: fmtQ(q) }, { label: 'Stack', value: `[${stack.join(', ')}]` }] })); }
  const rem = q.length - kk;
  for (let i = 0; i < rem; i++) { const x = q.shift()!; q.push(x); steps.push(lin(q, `Move remaining element ${x} from FRONT to REAR to restore order.`, 'Rotate remaining', inp, { stats: [{ label: 'Rotated', value: i + 1 }, { label: 'Queue', value: fmtQ(q) }] })); }
  steps.push(lin(q, `Done. Result: [${q.join(', ')}].`, 'Finalize', inp, { output: q, done: true, found: true }));
  return steps;
}

export function buildInterleaveSteps(input: string): VizStep[] {
  const arr = parseNumArray(input);
  const items = arr.length ? arr : [1, 2, 3, 4, 5, 6];
  const q = [...items]; const half = Math.floor(q.length / 2); const first: number[] = []; const steps: VizStep[] = [];
  steps.push(lin(q, `Interleave first and second half of [${q.join(', ')}].`, 'Initialize', items.join(', ')));
  for (let i = 0; i < half; i++) { const x = q.shift()!; first.push(x); steps.push(lin(q, `Dequeue ${x} into auxiliary queue (first half).`, 'Split first half', items.join(', '), { stats: [{ label: 'First half', value: `[${first.join(', ')}]` }, { label: 'Queue', value: fmtQ(q) }] })); }
  while (first.length) { const a = first.shift()!; q.push(a); const b = q.shift()!; q.push(b); steps.push(lin(q, `Enqueue ${a} (from first half) then ${b} (from second half).`, 'Interleave', items.join(', '), { stats: [{ label: 'First half left', value: `[${first.join(', ')}]` }, { label: 'Queue', value: fmtQ(q) }] })); }
  steps.push(lin(q, `Done. Interleaved: [${q.join(', ')}].`, 'Finalize', items.join(', '), { output: q, done: true, found: true }));
  return steps;
}

export function buildGenerateBinarySteps(input: string): VizStep[] {
  const n = Math.max(1, Math.min(20, Math.trunc(Number(input) || 10)));
  const q: string[] = ['1']; const res: string[] = []; const steps: VizStep[] = [];
  const inp = `n=${n}`;
  steps.push(queueStep({ queue: q.map(v=>qNode(v)), queueKind: 'linear', frontIndex: 0, rearIndex: 0, message: `Generate binary numbers 1..${n} using a queue. Start with "1".`, operation: 'Initialize', inputSummary: inp, stats: [{ label: 'Queue', value: `[${q.join(', ')}]` }, { label: 'Output', value: '[]' }] }));
  for (let i = 1; i <= n; i++) {
    const s = q.shift()!; res.push(s);
    steps.push(queueStep({ queue: q.map(v=>qNode(v)), queueKind: 'linear', frontIndex: q.length ? 0 : null, rearIndex: q.length ? q.length - 1 : null, message: `Dequeue "${s}" as binary for ${i}.`, operation: 'Dequeue/Output', inputSummary: inp, stats: [{ label: 'i', value: i }, { label: 'Generated', value: s }, { label: 'Queue', value: `[${q.join(', ')}]` }, { label: 'Output', value: `[${res.join(', ')}]` }], output: [...res] }));
    const s0 = s + '0', s1 = s + '1'; q.push(s0, s1);
    steps.push(queueStep({ queue: q.map((v,idx)=>qNode(v, idx>=q.length-2?'active':'default')), queueKind: 'linear', frontIndex: 0, rearIndex: q.length - 1, message: `Enqueue "${s0}" and "${s1}" for future numbers.`, operation: 'Enqueue children', inputSummary: inp, stats: [{ label: 'Enqueued', value: `${s0}, ${s1}` }, { label: 'Queue', value: `[${q.join(', ')}]` }, { label: 'Output', value: `[${res.join(', ')}]` }], output: [...res] }));
  }
  steps.push(queueStep({ queue: [], queueKind: 'linear', message: `Done. Binary 1..${n}: [${res.join(', ')}]`, operation: 'Finalize', inputSummary: inp, stats: [{ label: 'Output', value: `[${res.join(', ')}]` }], output: res, done: true, found: true }));
  return steps;
}

export function buildFirstNonRepeatingSteps(input: string): VizStep[] {
  const stream = (input || 'aabc').replace(/[^a-zA-Z0-9]/g, '').split('');
  const chars = stream.length ? stream : ['a', 'a', 'b', 'c'];
  const q: string[] = []; const freq: Record<string, number> = {}; const out: string[] = []; const steps: VizStep[] = [];
  const inp = chars.join('');
  steps.push(queueStep({ queue: [], queueKind: 'linear', message: `Stream: "${inp}". Track first non-repeating character at each step.`, operation: 'Initialize', inputSummary: inp, stats: [{ label: 'Index', value: '-' }, { label: 'Char', value: '-' }, { label: 'Output', value: '[]' }] }));
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i]; freq[ch] = (freq[ch] || 0) + 1; q.push(ch);
    steps.push(queueStep({ queue: q.map(v=>qNode(v)), queueKind: 'linear', frontIndex: q.length ? 0 : null, rearIndex: q.length ? q.length - 1 : null, message: `Read '${ch}': increment freq to ${freq[ch]} and enqueue.`, operation: 'Read/Enqueue', inputSummary: inp, stats: [{ label: 'Index', value: i }, { label: 'Char', value: ch }, { label: `freq[${ch}]`, value: freq[ch] }, { label: 'Queue', value: `[${q.join(', ')}]` }] }));
    while (q.length && freq[q[0]] > 1) { const r = q.shift()!; steps.push(queueStep({ queue: q.map(v=>qNode(v)), queueKind: 'linear', frontIndex: q.length ? 0 : null, rearIndex: q.length ? q.length - 1 : null, message: `FRONT '${r}' repeats (freq=${freq[r]}). Dequeue it.`, operation: 'Dequeue repeating', inputSummary: inp, stats: [{ label: 'Removed', value: r }, { label: 'Queue', value: `[${q.join(', ')}]` }] })); }
    const ans = q.length ? q[0] : '#'; out.push(ans);
    steps.push(queueStep({ queue: q.map((v,idx)=>qNode(v, idx===0 && q.length?'found':'default')), queueKind: 'linear', frontIndex: q.length ? 0 : null, rearIndex: q.length ? q.length - 1 : null, message: `First non-repeating now: '${ans}'.`, operation: 'Answer', inputSummary: inp, stats: [{ label: 'Index', value: i }, { label: 'Answer', value: ans }, { label: 'Queue', value: `[${q.join(', ')}]` }], output: [...out] }));
  }
  steps.push(queueStep({ queue: q.map(v=>qNode(v)), queueKind: 'linear', frontIndex: q.length ? 0 : null, rearIndex: q.length ? q.length - 1 : null, message: `Done. Output stream: [${out.join(', ')}]`, operation: 'Finalize', inputSummary: inp, output: out, done: true, found: true }));
  return steps;
}

export function buildQueueUsingStacksSteps(input: string): VizStep[] {
  const arr = parseNumArray(input);
  const valsIn = arr.length ? arr.slice(0, 4) : [10, 20, 30, 40];
  const inS: number[] = []; const outS: number[] = []; const logical: number[] = []; const steps: VizStep[] = [];
  const inp = valsIn.join(', ');
  const snapQ = (msg: string, op: string, extra?: any) => queueStep({ queue: logical.map(v=>qNode(v)), queueKind: 'linear', frontIndex: logical.length?0:null, rearIndex: logical.length?logical.length-1:null, message: msg, operation: op, inputSummary: inp, stats: [{ label: 'inStack', value: `[${inS.join(', ')}]` }, { label: 'outStack', value: `[${outS.join(', ')}]` }, { label: 'Queue view', value: fmtQ(logical) }, ...(extra?.stats||[])], aux: [{ label: 'inStack', values: [...inS] }, { label: 'outStack', values: [...outS] }], ...extra });
  steps.push(snapQ('Implement queue using two stacks (inStack, outStack).', 'Initialize'));
  for (const v of valsIn.slice(0, 3)) { inS.push(v); logical.push(v); steps.push(snapQ(`Enqueue ${v}: push into inStack.`, 'Enqueue', { })); }
  // dequeue: move in->out if out empty
  if (!outS.length) { while (inS.length) { outS.push(inS.pop()!); steps.push(snapQ('outStack empty: move all from inStack to outStack (reverses order).', 'Transfer', { })); } }
  const dq = outS.pop()!; logical.shift();
  steps.push(snapQ(`Dequeue returns ${dq} from top of outStack (FRONT of queue).`, 'Dequeue', { output: dq, done: true, found: true }));
  return steps;
}

export function buildStackUsingQueuesSteps(input: string): VizStep[] {
  const arr = parseNumArray(input);
  const valsIn = arr.length ? arr.slice(0, 4) : [10, 20, 30];
  let q1: number[] = []; let q2: number[] = []; const steps: VizStep[] = [];
  const inp = valsIn.join(', ');
  const snapS = (msg: string, op: string, extra?: any) => queueStep({ queue: q1.map(v=>qNode(v)), queueKind: 'linear', frontIndex: q1.length?0:null, rearIndex: q1.length?q1.length-1:null, message: msg, operation: op, inputSummary: inp, stats: [{ label: 'q1 (stack order)', value: `[${q1.join(', ')}]` }, { label: 'q2 (aux)', value: `[${q2.join(', ')}]` }, ...(extra?.stats||[])], aux: [{ label: 'q1', values: [...q1] }, { label: 'q2', values: [...q2] }], ...extra });
  steps.push(snapS('Implement stack using two queues by making push costly (new element comes to FRONT).', 'Initialize'));
  for (const v of valsIn) {
    q2.push(v); steps.push(snapS(`Push ${v}: enqueue into q2.`, 'Push step 1'));
    while (q1.length) { const x = q1.shift()!; q2.push(x); steps.push(snapS(`Move ${x} from q1 to q2.`, 'Push step 2')); }
    [q1, q2] = [q2, q1]; steps.push(snapS(`Swap q1,q2. q1 FRONT is now ${v} (stack TOP).`, 'Push step 3'));
  }
  const popped = q1.shift(); steps.push(snapS(`Pop removes ${popped} from FRONT of q1 (LIFO top).`, 'Pop', { output: popped, done: true, found: true }));
  return steps;
}