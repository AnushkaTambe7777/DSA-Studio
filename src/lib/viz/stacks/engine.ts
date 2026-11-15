import type { CellState, VizStat, VizStep } from '../types';

export const stackStep = (opts: {
  stack: (number | string)[];
  stackStates?: CellState[];
  capacity?: number;
  message: string;
  operation?: string;
  stats?: VizStat[];
  inputSummary?: string;
  found?: boolean;
  done?: boolean;
}): VizStep => ({
  stack: [...opts.stack],
  stackStates: opts.stackStates ? [...opts.stackStates] : opts.stack.map(() => 'default'),
  stackCapacity: opts.capacity,
  message: opts.message,
  operation: opts.operation,
  stats: opts.stats ? [...opts.stats] : [],
  inputSummary: opts.inputSummary,
  found: opts.found,
  done: opts.done,
});

export const parseNumArray = (input: string): number[] =>
  input.split(/[\s,;]+/).map((s) => s.trim()).filter(Boolean).map(Number).filter((n) => Number.isFinite(n)).map((n) => Math.trunc(n));

export const fmtStack = (s: (number | string)[]) => (s.length ? `[${s.join(', ')}]` : '[]');

export function buildBasicOpsSteps(_input: string): VizStep[] {
  const steps: VizStep[] = [];
  const stack: number[] = [];
  const cap = 5;
  const pushS = () => stack.map(() => 'default' as CellState);
  steps.push(stackStep({ stack, capacity: cap, message: 'Initialize empty stack. TOP = -1, size = 0.', operation: 'Initialize', inputSummary: 'push 10,20,30; pop; peek', stats: [{ label: 'TOP index', value: -1 }, { label: 'Size', value: 0 }, { label: 'Empty', value: 'yes' }] }));
  for (const v of [10, 20, 30]) {
    stack.push(v);
    steps.push(stackStep({ stack, capacity: cap, stackStates: stack.map((_, i) => i === stack.length - 1 ? 'active' : 'default'), message: `Push ${v} onto TOP. TOP becomes ${stack.length - 1}.`, operation: 'Push', inputSummary: 'push 10,20,30; pop; peek', stats: [{ label: 'TOP index', value: stack.length - 1 }, { label: 'TOP value', value: v }, { label: 'Size', value: stack.length }, { label: 'Full', value: stack.length === cap ? 'yes' : 'no' }] }));
  }
  steps.push(stackStep({ stack, capacity: cap, stackStates: stack.map((_, i) => i === stack.length - 1 ? 'compare' : 'default'), message: `Peek: TOP element is ${stack[stack.length - 1]}. Stack unchanged.`, operation: 'Peek', inputSummary: 'push 10,20,30; pop; peek', stats: [{ label: 'TOP index', value: stack.length - 1 }, { label: 'TOP value', value: stack[stack.length - 1] }, { label: 'Size', value: stack.length }] }));
  const popped = stack.pop()!;
  steps.push(stackStep({ stack, capacity: cap, stackStates: pushS(), message: `Pop removes ${popped} from TOP. New TOP is ${stack[stack.length - 1]}.`, operation: 'Pop', inputSummary: 'push 10,20,30; pop; peek', stats: [{ label: 'Popped', value: popped }, { label: 'TOP index', value: stack.length - 1 }, { label: 'TOP value', value: stack[stack.length - 1] }, { label: 'Size', value: stack.length }], done: true }));
  return steps;
}

export function buildPushPopSteps(input: string): VizStep[] {
  const vals = parseNumArray(input);
  const seq = vals.length ? vals : [10, 20, 30];
  const cap = Math.max(5, seq.length);
  const steps: VizStep[] = [];
  const stack: number[] = [];
  steps.push(stackStep({ stack, capacity: cap, message: 'Initialize empty stack.', operation: 'Initialize', inputSummary: seq.join(', '), stats: [{ label: 'TOP index', value: -1 }, { label: 'Size', value: 0 }] }));
  for (const v of seq) {
    stack.push(v);
    steps.push(stackStep({ stack, capacity: cap, stackStates: stack.map((_, i) => i === stack.length - 1 ? 'active' : 'default'), message: `Push ${v}: TOP moves to index ${stack.length - 1}.`, operation: 'Push', inputSummary: seq.join(', '), stats: [{ label: 'Pushed', value: v }, { label: 'TOP index', value: stack.length - 1 }, { label: 'Size', value: stack.length }] }));
  }
  while (stack.length > 0) {
    const p = stack.pop()!;
    steps.push(stackStep({ stack, capacity: cap, message: `Pop ${p}: TOP moves to ${stack.length - 1}.`, operation: 'Pop', inputSummary: seq.join(', '), stats: [{ label: 'Popped', value: p }, { label: 'TOP index', value: stack.length - 1 }, { label: 'Size', value: stack.length }], done: stack.length === 0 }));
  }
  return steps;
}

export function buildTraversalSteps(input: string): VizStep[] {
  const vals = parseNumArray(input);
  const arr = vals.length ? vals : [10, 20, 30, 40];
  const steps: VizStep[] = [];
  steps.push(stackStep({ stack: arr, message: 'Stack before traversal. We will visit elements from TOP to BOTTOM.', operation: 'Initialize', inputSummary: arr.join(', '), stats: [{ label: 'TOP index', value: arr.length - 1 }, { label: 'Size', value: arr.length }] }));
  for (let i = arr.length - 1; i >= 0; i--) {
    steps.push(stackStep({ stack: arr, stackStates: arr.map((_, idx) => idx === i ? 'active' : idx > i ? 'visited' : 'default'), message: `Visit index ${i}: value ${arr[i]}.`, operation: 'Visit', inputSummary: arr.join(', '), stats: [{ label: 'Current index', value: i }, { label: 'Current value', value: arr[i] }, { label: 'Visited', value: arr.length - i }], done: i === 0 }));
  }
  return steps;
}

export function buildIntroSteps(input: string): VizStep[] {
  const vals = parseNumArray(input);
  const arr = vals.length ? vals.slice(0, 4) : [10, 20, 30, 40];
  const steps: VizStep[] = [];
  const stack: number[] = [];
  steps.push(stackStep({ stack, message: 'Empty stack. LIFO: last in, first out.', operation: 'Initialize', inputSummary: arr.join(', '), stats: [{ label: 'TOP index', value: -1 }, { label: 'Size', value: 0 }] }));
  for (const v of arr) {
    stack.push(v);
    steps.push(stackStep({ stack, stackStates: stack.map((_, i) => i === stack.length - 1 ? 'active' : 'default'), message: `Push ${v} onto TOP.`, operation: 'Push', inputSummary: arr.join(', '), stats: [{ label: 'TOP', value: v }, { label: 'Size', value: stack.length }] }));
  }
  const top = stack[stack.length - 1];
  steps.push(stackStep({ stack, stackStates: stack.map((_, i) => i === stack.length - 1 ? 'found' : 'default'), message: `TOP is ${top}. This element will be removed first (LIFO).`, operation: 'Inspect TOP', inputSummary: arr.join(', '), stats: [{ label: 'TOP', value: top }, { label: 'BOTTOM', value: stack[0] }, { label: 'Size', value: stack.length }], done: true }));
  return steps;
}

export function buildImplementArraySteps(input: string): VizStep[] {
  const vals = parseNumArray(input);
  const seq = vals.length ? vals : [10, 20, 30, 40];
  const cap = 4;
  const steps: VizStep[] = [];
  const stack: number[] = [];
  steps.push(stackStep({ stack, capacity: cap, message: `Array-based stack with fixed capacity ${cap}. TOP = -1.`, operation: 'Initialize', inputSummary: seq.join(', '), stats: [{ label: 'TOP index', value: -1 }, { label: 'Capacity', value: cap }, { label: 'Size', value: 0 }] }));
  for (const v of seq) {
    if (stack.length >= cap) {
      steps.push(stackStep({ stack, capacity: cap, stackStates: stack.map(() => 'compare'), message: `Push ${v}: OVERFLOW (TOP == capacity-1). Operation rejected.`, operation: 'Push Overflow', inputSummary: seq.join(', '), stats: [{ label: 'Attempt', value: v }, { label: 'TOP index', value: stack.length - 1 }, { label: 'Capacity', value: cap }], found: false }));
      continue;
    }
    stack.push(v);
    steps.push(stackStep({ stack, capacity: cap, stackStates: stack.map((_, i) => i === stack.length - 1 ? 'active' : 'default'), message: `Push ${v} at index ${stack.length - 1}.`, operation: 'Push', inputSummary: seq.join(', '), stats: [{ label: 'Pushed', value: v }, { label: 'TOP index', value: stack.length - 1 }, { label: 'Size', value: stack.length }] }));
  }
  steps.push(stackStep({ stack, capacity: cap, message: 'Pop one element.', operation: 'Pop', inputSummary: seq.join(', '), stats: [{ label: 'TOP index', value: stack.length - 1 }, { label: 'Size', value: stack.length }] }));
  if (stack.length) {
    const p = stack.pop()!;
    steps.push(stackStep({ stack, capacity: cap, message: `Popped ${p}. TOP is now ${stack.length - 1}.`, operation: 'Pop', inputSummary: seq.join(', '), stats: [{ label: 'Popped', value: p }, { label: 'TOP index', value: stack.length - 1 }, { label: 'Size', value: stack.length }], done: true }));
  }
  return steps;
}

export function buildImplementLinkedSteps(input: string): VizStep[] {
  const vals = parseNumArray(input);
  const seq = vals.length ? vals : [10, 20, 30];
  const steps: VizStep[] = [];
  const stack: number[] = [];
  steps.push(stackStep({ stack, message: 'Linked-list stack: dynamic size, TOP points to head node.', operation: 'Initialize', inputSummary: seq.join(', '), stats: [{ label: 'TOP index', value: -1 }, { label: 'Size', value: 0 }, { label: 'Overflow', value: 'no (dynamic)' }] }));
  for (const v of seq) {
    stack.push(v);
    steps.push(stackStep({ stack, stackStates: stack.map((_, i) => i === stack.length - 1 ? 'active' : 'default'), message: `Push ${v}: new node becomes TOP.`, operation: 'Push', inputSummary: seq.join(', '), stats: [{ label: 'Pushed', value: v }, { label: 'TOP', value: v }, { label: 'Size', value: stack.length }] }));
  }
  const p = stack.pop()!;
  steps.push(stackStep({ stack, message: `Pop ${p}: TOP moves to next node.`, operation: 'Pop', inputSummary: seq.join(', '), stats: [{ label: 'Popped', value: p }, { label: 'TOP', value: stack.length ? stack[stack.length - 1] : 'null' }, { label: 'Size', value: stack.length }], done: true }));
  return steps;
}
