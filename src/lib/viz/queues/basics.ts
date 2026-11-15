import type { QueueNode, VizStep } from '../types';
import { parseNumArray, qNode, queueStep } from './engine';

export function buildIntroSteps(input: string): VizStep[] {
  const arr = parseNumArray(input);
  const items = arr.length ? arr.slice(0, 5) : [10, 20, 30, 40];
  const q: QueueNode[] = []; const steps: VizStep[] = [];
  steps.push(queueStep({ queue: q, queueKind: 'linear', message: 'Empty queue. FIFO: first element enqueued is the first dequeued.', operation: 'Initialize', inputSummary: items.join(', '), stats: [{ label: 'FRONT', value: 'null' }, { label: 'REAR', value: 'null' }, { label: 'Size', value: 0 }] }));
  for (const v of items) {
    q.push(qNode(v, 'active'));
    steps.push(queueStep({ queue: q.map((n, i) => qNode(n.value, i === q.length - 1 ? 'active' : 'default')), queueKind: 'linear', frontIndex: 0, rearIndex: q.length - 1, message: `Enqueue ${v} at REAR. Size becomes ${q.length}.`, operation: 'Enqueue', inputSummary: items.join(', '), stats: [{ label: 'FRONT', value: q[0].value }, { label: 'REAR', value: v }, { label: 'Size', value: q.length }] }));
  }
  const f = q[0].value;
  steps.push(queueStep({ queue: q.map((n, i) => qNode(n.value, i === 0 ? 'found' : 'default')), queueKind: 'linear', frontIndex: 0, rearIndex: q.length - 1, message: `FRONT is ${f}. It will be dequeued first (FIFO).`, operation: 'Inspect FRONT', inputSummary: items.join(', '), stats: [{ label: 'FRONT', value: f }, { label: 'REAR', value: q[q.length - 1].value }, { label: 'Size', value: q.length }], done: true }));
  return steps;
}

export function buildStructureSteps(input: string): VizStep[] {
  const arr = parseNumArray(input);
  const items = arr.length ? arr.slice(0, 5) : [10, 20, 30, 40];
  const q: QueueNode[] = items.map((v) => qNode(v));
  return [
    queueStep({ queue: [], queueKind: 'linear', message: 'Queue has two pointers: FRONT (dequeue end) and REAR (enqueue end). Empty: FRONT=REAR=null.', operation: 'Initialize', inputSummary: items.join(', '), stats: [{ label: 'FRONT', value: 'null' }, { label: 'REAR', value: 'null' }, { label: 'Size', value: 0 }] }),
    queueStep({ queue: q.map((n, i) => qNode(n.value, i === 0 ? 'compare' : 'default')), queueKind: 'linear', frontIndex: 0, rearIndex: q.length - 1, message: `FRONT points to first element ${q[0].value}. Dequeue happens here.`, operation: 'FRONT', inputSummary: items.join(', '), stats: [{ label: 'FRONT index', value: 0 }, { label: 'FRONT value', value: q[0].value }, { label: 'Size', value: q.length }] }),
    queueStep({ queue: q.map((n, i) => qNode(n.value, i === q.length - 1 ? 'active' : i === 0 ? 'compare' : 'default')), queueKind: 'linear', frontIndex: 0, rearIndex: q.length - 1, message: `REAR points to last element ${q[q.length - 1].value}. Enqueue happens here.`, operation: 'REAR', inputSummary: items.join(', '), stats: [{ label: 'FRONT', value: q[0].value }, { label: 'REAR index', value: q.length - 1 }, { label: 'REAR value', value: q[q.length - 1].value }, { label: 'Size', value: q.length }], done: true }),
  ];
}

export function buildMemorySteps(input: string): VizStep[] {
  const arr = parseNumArray(input);
  const items = arr.length ? arr.slice(0, 4) : [10, 20, 30, 40];
  const linear = items.map((v, i) => qNode(v, 'default', { label: `a[${i}]` }));
  const linked = items.map((v) => qNode(v, 'default'));
  return [
    queueStep({ queue: linear, queueKind: 'linear', frontIndex: 0, rearIndex: linear.length - 1, message: 'Array-based queue: contiguous memory, elements stored in adjacent slots by index.', operation: 'Array memory', inputSummary: items.join(', '), stats: [{ label: 'Representation', value: 'Array' }, { label: 'Contiguous', value: 'yes' }, { label: 'Access', value: 'index-based' }] }),
    queueStep({ queue: linked, queueKind: 'linked', frontIndex: 0, rearIndex: linked.length - 1, message: 'Linked-list queue: nodes in dynamic memory; each node stores value and next pointer. FRONT=head, REAR=tail.', operation: 'Linked memory', inputSummary: items.join(', '), stats: [{ label: 'Representation', value: 'Linked list' }, { label: 'Contiguous', value: 'no' }, { label: 'Pointers', value: 'next links' }], done: true }),
  ];
}

export function buildTypesSteps(input: string): VizStep[] {
  const arr = parseNumArray(input);
  const items = arr.length ? arr.slice(0, 4) : [10, 20, 30, 40];
  const cap = 5;
  const circ = [qNode(items[0]), qNode(items[1]), qNode(items[2]), qNode(items[3]), qNode(50, 'active')];
  return [
    queueStep({ queue: items.map((v) => qNode(v)), queueKind: 'linear', frontIndex: 0, rearIndex: items.length - 1, message: 'Simple (linear) queue: enqueue at REAR, dequeue at FRONT. Fixed array can waste space after dequeues.', operation: 'Simple queue', inputSummary: items.join(', '), stats: [{ label: 'Type', value: 'Simple' }, { label: 'Order', value: 'FIFO' }] }),
    queueStep({ queue: circ, queueKind: 'circular', queueCapacity: cap, frontIndex: 0, rearIndex: 4, message: 'Circular queue: indices wrap using modulo. REAR moves to (rear+1)%capacity, reusing freed slots.', operation: 'Circular queue', inputSummary: items.join(', ') + ', enqueue 50', stats: [{ label: 'Type', value: 'Circular' }, { label: 'Capacity', value: cap }, { label: 'rear', value: `(3+1)%${cap}=4` }] }),
    queueStep({ queue: items.map((v, i) => qNode(v, i === 0 || i === items.length - 1 ? 'compare' : 'default')), queueKind: 'deque', frontIndex: 0, rearIndex: items.length - 1, message: 'Deque (double-ended queue): insert and delete allowed at both FRONT and REAR.', operation: 'Deque', inputSummary: items.join(', '), stats: [{ label: 'Type', value: 'Deque' }, { label: 'Ends', value: 'both active' }] }),
    queueStep({ queue: [qNode(10, 'default', { priority: 3 }), qNode(30, 'active', { priority: 1 }), qNode(20, 'default', { priority: 2 })], queueKind: 'priority', frontIndex: 0, rearIndex: 2, message: 'Priority queue: elements dequeued by priority (min/max), not by insertion order.', operation: 'Priority queue', inputSummary: '(10,p3),(30,p1),(20,p2)', stats: [{ label: 'Type', value: 'Priority' }, { label: 'Highest priority', value: '30 (p1)' }], done: true }),
  ];
}

export function buildOperationsSteps(input: string): VizStep[] {
  const arr = parseNumArray(input);
  const seq = arr.length ? arr.slice(0, 4) : [10, 20, 30, 40];
  const q: QueueNode[] = []; const steps: VizStep[] = [];
  steps.push(queueStep({ queue: q, queueKind: 'linear', message: 'Initialize empty queue. FRONT=REAR=null.', operation: 'Initialize', inputSummary: seq.join(', '), stats: [{ label: 'FRONT', value: 'null' }, { label: 'REAR', value: 'null' }, { label: 'Size', value: 0 }, { label: 'Empty', value: 'yes' }] }));
  for (const v of seq.slice(0, 3)) {
    q.push(qNode(v));
    steps.push(queueStep({ queue: q.map((n, i) => qNode(n.value, i === q.length - 1 ? 'active' : 'default')), queueKind: 'linear', frontIndex: 0, rearIndex: q.length - 1, message: `Enqueue ${v} at REAR.`, operation: 'Enqueue', inputSummary: seq.join(', '), stats: [{ label: 'FRONT', value: q[0].value }, { label: 'REAR', value: q[q.length - 1].value }, { label: 'Size', value: q.length }, { label: 'Complexity', value: 'O(1)' }] }));
  }
  steps.push(queueStep({ queue: q.map((n, i) => qNode(n.value, i === 0 ? 'compare' : 'default')), queueKind: 'linear', frontIndex: 0, rearIndex: q.length - 1, message: `Peek/Front returns ${q[0].value} without removing.`, operation: 'Peek', inputSummary: seq.join(', '), stats: [{ label: 'FRONT value', value: q[0].value }, { label: 'Size', value: q.length }, { label: 'Complexity', value: 'O(1)' }] }));
  const dq = q.shift()!;
  steps.push(queueStep({ queue: q.map((n) => qNode(n.value, 'default')), queueKind: 'linear', frontIndex: q.length ? 0 : null, rearIndex: q.length ? q.length - 1 : null, message: `Dequeue removes ${dq.value} from FRONT. New FRONT is ${q.length ? q[0].value : 'null'}.`, operation: 'Dequeue', inputSummary: seq.join(', '), stats: [{ label: 'Dequeued', value: dq.value }, { label: 'FRONT', value: q.length ? q[0].value : 'null' }, { label: 'Size', value: q.length }, { label: 'Complexity', value: 'O(1)' }], done: true }));
  return steps;
}

export function buildArrayQueueSteps(input: string): VizStep[] {
  const arr = parseNumArray(input);
  const seq = arr.length ? arr.slice(0, 6) : [10, 20, 30, 40, 50];
  const cap = 4; const slots: (QueueNode | null)[] = Array(cap).fill(null);
  let front = -1, rear = -1, size = 0; const steps: VizStep[] = [];
  const snap = (msg: string, op: string, extra?: Partial<Parameters<typeof queueStep>[0]>) => queueStep({ queue: slots.map((n) => n ? qNode(n.value, n.state) : qNode('', 'eliminated')), queueKind: 'linear', queueCapacity: cap, frontIndex: front >= 0 ? front : null, rearIndex: rear >= 0 ? rear : null, message: msg, operation: op, inputSummary: seq.join(', '), stats: [{ label: 'front', value: front }, { label: 'rear', value: rear }, { label: 'size', value: size }, { label: 'capacity', value: cap }], ...extra });
  steps.push(snap('Array-based queue with fixed capacity 4. front=rear=-1 (empty).', 'Initialize'));
  for (const v of seq) {
    if (rear === cap - 1) {
      steps.push(snap(`Enqueue ${v}: rear at last index (no shifting). Queue reports full/overflow for linear array.`, 'Overflow', { found: false }));
      continue;
    }
    if (front === -1) front = 0;
    rear++; slots[rear] = qNode(v, 'active'); size++;
    steps.push(snap(`Enqueue ${v} at index ${rear}. front=${front}, rear=${rear}.`, 'Enqueue'));
  }
  if (front !== -1 && front <= rear) {
    const out = slots[front]!; slots[front] = qNode('', 'visited'); front++; size--;
    steps.push(snap(`Dequeue ${out.value} from front. Front moves to ${front} without shifting elements.`, 'Dequeue'));
  }
  steps.push(snap('Linear array queue can waste space after dequeues (front advanced). Circular queue solves this.', 'Finalize', { done: true }));
  return steps;
}

export function buildLinkedQueueSteps(input: string): VizStep[] {
  const arr = parseNumArray(input);
  const seq = arr.length ? arr.slice(0, 5) : [10, 20, 30, 40];
  const q: QueueNode[] = []; const steps: VizStep[] = [];
  steps.push(queueStep({ queue: q, queueKind: 'linked', message: 'Linked-list queue: FRONT and REAR are node pointers. Dynamic size, no fixed capacity overflow.', operation: 'Initialize', inputSummary: seq.join(', '), stats: [{ label: 'FRONT', value: 'null' }, { label: 'REAR', value: 'null' }, { label: 'Size', value: 0 }] }));
  for (const v of seq) {
    q.push(qNode(v));
    steps.push(queueStep({ queue: q.map((n, i) => qNode(n.value, i === q.length - 1 ? 'active' : 'default')), queueKind: 'linked', frontIndex: 0, rearIndex: q.length - 1, message: `Enqueue ${v}: create node, REAR.next points to it, update REAR.`, operation: 'Enqueue', inputSummary: seq.join(', '), stats: [{ label: 'FRONT', value: q[0].value }, { label: 'REAR', value: v }, { label: 'Size', value: q.length }] }));
  }
  const dq = q.shift()!;
  steps.push(queueStep({ queue: q.map((n) => qNode(n.value, 'default')), queueKind: 'linked', frontIndex: q.length ? 0 : null, rearIndex: q.length ? q.length - 1 : null, message: `Dequeue ${dq.value}: remove FRONT node, advance FRONT to next.`, operation: 'Dequeue', inputSummary: seq.join(', '), stats: [{ label: 'Dequeued', value: dq.value }, { label: 'FRONT', value: q.length ? q[0].value : 'null' }, { label: 'Size', value: q.length }], done: true }));
  return steps;
}

export function buildEnqueueDequeueDetailedSteps(input: string): VizStep[] {
  const arr = parseNumArray(input);
  const seq = arr.length ? arr.slice(0, 4) : [10, 20, 30];
  const q: QueueNode[] = []; const steps: VizStep[] = [];
  steps.push(queueStep({ queue: [], queueKind: 'linear', message: 'Detailed: before any enqueue, queue empty, FRONT=REAR=-1/null.', operation: 'Initial state', inputSummary: seq.join(', '), stats: [{ label: 'FRONT', value: 'null' }, { label: 'REAR', value: 'null' }, { label: 'Size', value: 0 }] }));
  for (let i = 0; i < seq.length; i++) {
    const v = seq[i];
    q.push(qNode(v));
    steps.push(queueStep({ queue: q.map((n, j) => qNode(n.value, j === q.length - 1 ? 'active' : 'default')), queueKind: 'linear', frontIndex: 0, rearIndex: q.length - 1, message: `Step ${i + 1} Enqueue(${v}): insert at REAR. REAR becomes index ${q.length - 1}.`, operation: `Enqueue ${v}`, inputSummary: seq.join(', '), stats: [{ label: 'Enqueued', value: v }, { label: 'FRONT idx', value: 0 }, { label: 'REAR idx', value: q.length - 1 }, { label: 'FRONT val', value: q[0].value }, { label: 'REAR val', value: q[q.length - 1].value }, { label: 'Size', value: q.length }] }));
  }
  const d = q.shift()!;
  steps.push(queueStep({ queue: q.map((n) => qNode(n.value, 'default')), queueKind: 'linear', frontIndex: q.length ? 0 : null, rearIndex: q.length ? q.length - 1 : null, message: `Dequeue(): remove FRONT element ${d.value}. FRONT advances; elements are NOT shifted.`, operation: 'Dequeue', inputSummary: seq.join(', '), stats: [{ label: 'Dequeued', value: d.value }, { label: 'FRONT val', value: q.length ? q[0].value : 'null' }, { label: 'REAR val', value: q.length ? q[q.length - 1].value : 'null' }, { label: 'Size', value: q.length }], done: true }));
  return steps;
}

export function buildCircularQueueSteps(input: string): VizStep[] {
  const arr = parseNumArray(input);
  const seq = arr.length ? arr : [10, 20, 30, 40, 50];
  const cap = 5; const buf: (number | null)[] = Array(cap).fill(null);
  let front = -1, rear = -1, size = 0; const steps: VizStep[] = [];
  const snap = (msg: string, op: string, activeIdx: number | null = null, extra?: Partial<Parameters<typeof queueStep>[0]>) => queueStep({
    queue: buf.map((v, i) => qNode(v ?? '', v === null ? 'eliminated' : (i === activeIdx ? 'active' : 'default'))),
    queueKind: 'circular', queueCapacity: cap, frontIndex: front >= 0 ? front : null, rearIndex: rear >= 0 ? rear : null,
    message: msg, operation: op, inputSummary: seq.slice(0, 5).join(', '), stats: [{ label: 'front', value: front }, { label: 'rear', value: rear }, { label: 'size', value: size }, { label: 'capacity', value: cap }, { label: 'full', value: size === cap ? 'yes' : 'no' }, { label: 'empty', value: size === 0 ? 'yes' : 'no' }], ...extra
  });
  steps.push(snap('Circular queue with capacity 5. front=rear=-1.', 'Initialize'));
  const ops: { t: 'e' | 'd'; v?: number }[] = [{ t: 'e', v: seq[0] ?? 10 }, { t: 'e', v: seq[1] ?? 20 }, { t: 'e', v: seq[2] ?? 30 }, { t: 'e', v: seq[3] ?? 40 }, { t: 'd' }, { t: 'd' }, { t: 'e', v: seq[4] ?? 50 }, { t: 'e', v: (seq[0] ?? 10) + 50 }];
  for (const o of ops) {
    if (o.t === 'e') {
      const v = o.v!;
      if (size === cap) { steps.push(snap(`Enqueue ${v}: queue full ((rear+1)%cap == front).`, 'Overflow', null, { found: false })); continue; }
      if (front === -1) front = 0;
      rear = (rear + 1) % cap; buf[rear] = v; size++;
      steps.push(snap(`Enqueue ${v}: rear = (rear+1)%${cap} = ${rear}. Wraparound reuses freed slots.`, 'Enqueue', rear));
    } else {
      if (size === 0) { steps.push(snap('Dequeue: queue empty (underflow).', 'Underflow', null, { found: false })); continue; }
      const out = buf[front]!; buf[front] = null; size--;
      const oldFront = front;
      if (size === 0) { front = -1; rear = -1; } else { front = (front + 1) % cap; }
      steps.push(snap(`Dequeue ${out}: removed index ${oldFront}, front moves to ${front}.`, 'Dequeue', null));
    }
  }
  steps.push(snap('Circular queue avoids wasted space by modulo wraparound.', 'Finalize', null, { done: true }));
  return steps;
}

export function buildDequeSteps(input: string): VizStep[] {
  const arr = parseNumArray(input);
  const seed = arr.length ? arr.slice(0, 3) : [20, 30, 40];
  let dq: QueueNode[] = seed.map((v) => qNode(v)); const steps: VizStep[] = [];
  const snap = (msg: string, op: string, extra?: Partial<Parameters<typeof queueStep>[0]>) => queueStep({ queue: dq.map((n) => ({ ...n })), queueKind: 'deque', frontIndex: dq.length ? 0 : null, rearIndex: dq.length ? dq.length - 1 : null, message: msg, operation: op, inputSummary: seed.join(', '), stats: [{ label: 'FRONT', value: dq.length ? dq[0].value : 'null' }, { label: 'REAR', value: dq.length ? dq[dq.length - 1].value : 'null' }, { label: 'Size', value: dq.length }], ...extra });
  steps.push(snap('Initial deque. Both ends support insert/delete.', 'Initialize'));
  dq = [qNode(10, 'active'), ...dq.map(n=>qNode(n.value))]; steps.push(snap('insertFront(10): new element becomes FRONT.', 'Insert Front'));
  dq = [...dq.map(n=>qNode(n.value)), qNode(50, 'active')]; steps.push(snap('insertRear(50): new element becomes REAR.', 'Insert Rear'));
  const df = dq.shift()!; steps.push(snap(`deleteFront(): removed ${df.value} from FRONT.`, 'Delete Front'));
  const dr = dq.pop()!; steps.push(snap(`deleteRear(): removed ${dr.value} from REAR.`, 'Delete Rear', { done: true }));
  return steps;
}

export function buildPriorityQueueSteps(input: string): VizStep[] {
  const arr = parseNumArray(input);
  const valsIn = arr.length ? arr.slice(0, 5) : [30, 10, 50, 20, 40];
  // max-heap behavior
  const heap: number[] = []; const steps: VizStep[] = [];
  const snap = (msg: string, op: string, extra?: Partial<Parameters<typeof queueStep>[0]>) => queueStep({ queue: heap.map((v, i) => qNode(v, i === 0 ? 'found' : 'default', { priority: v })), queueKind: 'priority', frontIndex: heap.length ? 0 : null, rearIndex: heap.length ? heap.length - 1 : null, message: msg, operation: op, inputSummary: valsIn.join(', '), stats: [{ label: 'Heap', value: `[${heap.join(', ')}]` }, { label: 'Top priority', value: heap.length ? heap[0] : 'n/a' }, { label: 'Size', value: heap.length }], treeLevels: heap.length ? [heap.slice(0,1).map(v=>qNode(v,'found')), heap.slice(1,3).map(v=>qNode(v)), heap.slice(3,7).map(v=>qNode(v))].filter(l=>l.length) : [], ...extra });
  const siftUp = (i: number) => { while (i > 0) { const p = Math.floor((i - 1) / 2); if (heap[p] >= heap[i]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const siftDown = (i: number) => { for (;;) { let l = 2 * i + 1, r = 2 * i + 2, m = i; if (l < heap.length && heap[l] > heap[m]) m = l; if (r < heap.length && heap[r] > heap[m]) m = r; if (m === i) break; [heap[i], heap[m]] = [heap[m], heap[i]]; i = m; } };
  steps.push(snap('Priority queue (max-heap): highest priority served first.', 'Initialize'));
  for (const v of valsIn) { heap.push(v); siftUp(heap.length - 1); steps.push(snap(`Insert ${v}: add and heapify up to maintain heap property.`, 'Insert', {})); }
  const top = heap[0]; heap[0] = heap[heap.length - 1]; heap.pop(); if (heap.length) siftDown(0);
  steps.push(snap(`Extract max ${top}: remove root, move last to root, heapify down.`, 'Extract Max', { done: true, output: [top, ...heap] }));
  return steps;
}