import type { VizStep } from '../types';
import { fmtStack, parseNumArray, stackStep } from './engine';

export function buildNextGreaterSteps(input: string): VizStep[] {
  const arr = parseNumArray(input);
  const a = arr.length ? arr : [4, 5, 2, 10];
  const res = Array(a.length).fill(-1);
  const stackIdx: number[] = []; // indices
  const steps: VizStep[] = [];
  steps.push(stackStep({ stack: [], message: `Array: [${a.join(', ')}]. Find next greater element for each index.`, operation: 'Initialize', inputSummary: `[${a.join(', ')}]`, stats: [{ label: 'i', value: '-' }, { label: 'Result', value: `[${res.join(', ')}]` }] }));
  for (let i = 0; i < a.length; i++) {
    while (stackIdx.length && a[stackIdx[stackIdx.length - 1]] < a[i]) {
      const idx = stackIdx.pop()!;
      res[idx] = a[i];
      steps.push(stackStep({ stack: stackIdx.map(k => a[k]), message: `a[${i}]=${a[i]} > a[${idx}]=${a[idx]} → resolve index ${idx}.`, operation: 'Resolve', inputSummary: `[${a.join(', ')}]`, stats: [{ label: 'i', value: i }, { label: 'Current', value: a[i] }, { label: `res[${idx}]`, value: a[i] }, { label: 'Result', value: `[${res.join(', ')}]` }, { label: 'Stack(idx)', value: fmtStack(stackIdx) }] }));
    }
    stackIdx.push(i);
    steps.push(stackStep({ stack: stackIdx.map(k => a[k]), stackStates: stackIdx.map((_, j) => j === stackIdx.length - 1 ? 'active' : 'default'), message: `Push index ${i} (value ${a[i]}) onto stack.`, operation: 'Push index', inputSummary: `[${a.join(', ')}]`, stats: [{ label: 'i', value: i }, { label: 'Current', value: a[i] }, { label: 'Result', value: `[${res.join(', ')}]` }, { label: 'Stack(idx)', value: fmtStack(stackIdx) }] }));
  }
  steps.push(stackStep({ stack: stackIdx.map(k => a[k]), message: `Done. Unresolved indices keep -1. Result: [${res.join(', ')}]`, operation: 'Finalize', inputSummary: `[${a.join(', ')}]`, stats: [{ label: 'Result', value: `[${res.join(', ')}]` }], done: true, found: true }));
  return steps;
}

export function buildNextSmallerSteps(input: string): VizStep[] {
  const arr = parseNumArray(input);
  const a = arr.length ? arr : [4, 5, 2, 10];
  const res = Array(a.length).fill(-1);
  const stackIdx: number[] = [];
  const steps: VizStep[] = [];
  steps.push(stackStep({ stack: [], message: `Array: [${a.join(', ')}]. Find next smaller element.`, operation: 'Initialize', inputSummary: `[${a.join(', ')}]`, stats: [{ label: 'Result', value: `[${res.join(', ')}]` }] }));
  for (let i = 0; i < a.length; i++) {
    while (stackIdx.length && a[stackIdx[stackIdx.length - 1]] > a[i]) {
      const idx = stackIdx.pop()!; res[idx] = a[i];
      steps.push(stackStep({ stack: stackIdx.map(k => a[k]), message: `a[${i}]=${a[i]} < a[${idx}]=${a[idx]} → resolve index ${idx}.`, operation: 'Resolve', inputSummary: `[${a.join(', ')}]`, stats: [{ label: 'i', value: i }, { label: 'Current', value: a[i] }, { label: `res[${idx}]`, value: a[i] }, { label: 'Result', value: `[${res.join(', ')}]` }] }));
    }
    stackIdx.push(i);
    steps.push(stackStep({ stack: stackIdx.map(k => a[k]), stackStates: stackIdx.map((_, j) => j === stackIdx.length - 1 ? 'active' : 'default'), message: `Push index ${i} (value ${a[i]}).`, operation: 'Push index', inputSummary: `[${a.join(', ')}]`, stats: [{ label: 'i', value: i }, { label: 'Current', value: a[i] }, { label: 'Result', value: `[${res.join(', ')}]` }] }));
  }
  steps.push(stackStep({ stack: stackIdx.map(k => a[k]), message: `Done. Result: [${res.join(', ')}]`, operation: 'Finalize', inputSummary: `[${a.join(', ')}]`, stats: [{ label: 'Result', value: `[${res.join(', ')}]` }], done: true, found: true }));
  return steps;
}

export function buildStockSpanSteps(input: string): VizStep[] {
  const a = parseNumArray(input);
  const prices = a.length ? a : [100, 80, 60, 70, 60, 75, 85];
  const span = Array(prices.length).fill(1);
  const st: number[] = []; // indices
  const steps: VizStep[] = [];
  steps.push(stackStep({ stack: [], message: `Prices: [${prices.join(', ')}]. Compute stock span.`, operation: 'Initialize', inputSummary: `[${prices.join(', ')}]`, stats: [{ label: 'Spans', value: `[${span.join(', ')}]` }] }));
  for (let i = 0; i < prices.length; i++) {
    while (st.length && prices[st[st.length - 1]] <= prices[i]) st.pop();
    span[i] = st.length === 0 ? (i + 1) : (i - st[st.length - 1]);
    st.push(i);
    steps.push(stackStep({ stack: st.map(k => prices[k]), stackStates: st.map((_, j) => j === st.length - 1 ? 'active' : 'default'), message: `Day ${i}, price ${prices[i]} → span ${span[i]}.`, operation: 'Compute span', inputSummary: `[${prices.join(', ')}]`, stats: [{ label: 'Day', value: i }, { label: 'Price', value: prices[i] }, { label: 'Span', value: span[i] }, { label: 'Spans', value: `[${span.join(', ')}]` }, { label: 'Stack days', value: fmtStack(st) }] }));
  }
  steps.push(stackStep({ stack: st.map(k => prices[k]), message: `Done. Spans: [${span.join(', ')}]`, operation: 'Finalize', inputSummary: `[${prices.join(', ')}]`, stats: [{ label: 'Spans', value: `[${span.join(', ')}]` }], done: true, found: true }));
  return steps;
}

export function buildDailyTemperaturesSteps(input: string): VizStep[] {
  const a = parseNumArray(input);
  const temps = a.length ? a : [73, 74, 75, 71, 69, 72, 76, 73];
  const ans = Array(temps.length).fill(0);
  const st: number[] = [];
  const steps: VizStep[] = [];
  steps.push(stackStep({ stack: [], message: `Temperatures: [${temps.join(', ')}]. Find days until warmer.`, operation: 'Initialize', inputSummary: `[${temps.join(', ')}]`, stats: [{ label: 'Answer', value: `[${ans.join(', ')}]` }] }));
  for (let i = 0; i < temps.length; i++) {
    while (st.length && temps[st[st.length - 1]] < temps[i]) {
      const prev = st.pop()!; ans[prev] = i - prev;
      steps.push(stackStep({ stack: st.map(k => temps[k]), message: `Day ${i} (${temps[i]}°) warmer than day ${prev} (${temps[prev]}°) → wait ${ans[prev]} day(s).`, operation: 'Resolve', inputSummary: `[${temps.join(', ')}]`, stats: [{ label: 'i', value: i }, { label: 'Temp', value: temps[i] }, { label: `ans[${prev}]`, value: ans[prev] }, { label: 'Answer', value: `[${ans.join(', ')}]` }] }));
    }
    st.push(i);
    steps.push(stackStep({ stack: st.map(k => temps[k]), stackStates: st.map((_, j) => j === st.length - 1 ? 'active' : 'default'), message: `Push day ${i} (${temps[i]}°).`, operation: 'Push index', inputSummary: `[${temps.join(', ')}]`, stats: [{ label: 'i', value: i }, { label: 'Temp', value: temps[i] }, { label: 'Answer', value: `[${ans.join(', ')}]` }] }));
  }
  steps.push(stackStep({ stack: st.map(k => temps[k]), message: `Done. Answer: [${ans.join(', ')}]`, operation: 'Finalize', inputSummary: `[${temps.join(', ')}]`, stats: [{ label: 'Answer', value: `[${ans.join(', ')}]` }], done: true, found: true }));
  return steps;
}

export function buildLargestRectangleSteps(input: string): VizStep[] {
  const a = parseNumArray(input);
  const heights = a.length ? a : [2, 1, 5, 6, 2, 3];
  const h = [...heights, 0];
  const st: number[] = []; let maxArea = 0;
  const steps: VizStep[] = [];
  steps.push(stackStep({ stack: [], message: `Heights: [${heights.join(', ')}] (+ sentinel 0). Find largest rectangle.`, operation: 'Initialize', inputSummary: `[${heights.join(', ')}]`, stats: [{ label: 'Max area', value: 0 }] }));
  for (let i = 0; i < h.length; i++) {
    while (st.length && h[st[st.length - 1]] > h[i]) {
      const topIdx = st.pop()!;
      const height = h[topIdx];
      const width = st.length === 0 ? i : i - st[st.length - 1] - 1;
      const area = height * width; maxArea = Math.max(maxArea, area);
      steps.push(stackStep({ stack: st.map(k => h[k]), message: `Pop height ${height} (idx ${topIdx}) with current idx ${i}, height ${h[i]}. width=${width}, area=${area}.`, operation: 'Pop/Area', inputSummary: `[${heights.join(', ')}]`, stats: [{ label: 'i', value: i }, { label: 'Popped idx', value: topIdx }, { label: 'Height', value: height }, { label: 'Width', value: width }, { label: 'Area', value: area }, { label: 'Max area', value: maxArea }] }));
    }
    st.push(i);
    steps.push(stackStep({ stack: st.map(k => h[k]), stackStates: st.map((_, j) => j === st.length - 1 ? 'active' : 'default'), message: `Push index ${i} (height ${h[i]}).`, operation: 'Push index', inputSummary: `[${heights.join(', ')}]`, stats: [{ label: 'i', value: i }, { label: 'Height', value: h[i] }, { label: 'Max area', value: maxArea }] }));
  }
  steps.push(stackStep({ stack: [], message: `Done. Largest rectangle area = ${maxArea}.`, operation: 'Finalize', inputSummary: `[${heights.join(', ')}]`, stats: [{ label: 'Max area', value: maxArea }], done: true, found: true }));
  return steps;
}

export function buildMinStackSteps(input: string): VizStep[] {
  const raw = (input || 'push 5, push 2, getMin, pop, getMin').split(/[;,]+/).map(s => s.trim()).filter(Boolean);
  const ops = raw.length ? raw : ['push 5', 'push 2', 'getMin', 'pop', 'getMin'];
  const stack: number[] = []; const minStack: number[] = []; const steps: VizStep[] = [];
  steps.push(stackStep({ stack: [], message: 'Initialize Min Stack (main + min stack).', operation: 'Initialize', inputSummary: ops.join(', '), stats: [{ label: 'Operation', value: '-' }, { label: 'Min', value: 'n/a' }, { label: 'Min stack', value: '[]' }] }));
  for (let i = 0; i < ops.length; i++) {
    const op = ops[i];
    const m = op.match(/^push\s+(-?\d+)/i);
    if (m) {
      const v = Number(m[1]); stack.push(v);
      const newMin = minStack.length ? Math.min(minStack[minStack.length - 1], v) : v;
      minStack.push(newMin);
      steps.push(stackStep({ stack: [...stack], stackStates: stack.map((_, j) => j === stack.length - 1 ? 'active' : 'default'), message: `push ${v}: min becomes ${newMin}.`, operation: 'push', inputSummary: ops.join(', '), stats: [{ label: 'Op', value: op }, { label: 'Top', value: v }, { label: 'Min', value: newMin }, { label: 'Min stack', value: fmtStack(minStack) }] }));
    } else if (/^pop/i.test(op)) {
      const p = stack.pop(); minStack.pop();
      steps.push(stackStep({ stack: [...stack], message: `pop: removed ${p ?? 'n/a'}.`, operation: 'pop', inputSummary: ops.join(', '), stats: [{ label: 'Op', value: op }, { label: 'Popped', value: p ?? 'n/a' }, { label: 'Min', value: minStack.length ? minStack[minStack.length - 1] : 'n/a' }, { label: 'Min stack', value: fmtStack(minStack) }] }));
    } else if (/^top|^peek/i.test(op)) {
      steps.push(stackStep({ stack: [...stack], stackStates: stack.map((_, j) => j === stack.length - 1 ? 'compare' : 'default'), message: `top: ${stack.length ? stack[stack.length - 1] : 'n/a'}.`, operation: 'top', inputSummary: ops.join(', '), stats: [{ label: 'Op', value: op }, { label: 'Top', value: stack.length ? stack[stack.length - 1] : 'n/a' }, { label: 'Min', value: minStack.length ? minStack[minStack.length - 1] : 'n/a' }] }));
    } else if (/^get\s*min/i.test(op)) {
      steps.push(stackStep({ stack: [...stack], message: `getMin: ${minStack.length ? minStack[minStack.length - 1] : 'n/a'} (O(1)).`, operation: 'getMin', inputSummary: ops.join(', '), stats: [{ label: 'Op', value: op }, { label: 'Min', value: minStack.length ? minStack[minStack.length - 1] : 'n/a' }, { label: 'Min stack', value: fmtStack(minStack) }] }));
    }
  }
  steps.push(stackStep({ stack: [...stack], message: 'Done.', operation: 'Finalize', inputSummary: ops.join(', '), stats: [{ label: 'Final min', value: minStack.length ? minStack[minStack.length - 1] : 'n/a' }], done: true, found: true }));
  return steps;
}
