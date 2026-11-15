import type { CellState, LLNode, VizStep } from './types';

const address = (index: number): string => `0x${(0x1000 + index * 0x10).toString(16).toUpperCase()}`;

interface NodeOverride {
  state?: CellState;
  pointers?: string[];
}

type NodeSeed = number | { value: number; address?: string };

const nodesFrom = (seeds: NodeSeed[], overrides: Record<number, NodeOverride> = {}): LLNode[] =>
  seeds.map((seed, index) => {
    const value = typeof seed === 'number' ? seed : seed.value;
    const addr = typeof seed === 'object' && seed.address ? seed.address : address(index);
    return {
      id: `n${index}`,
      value,
      address: addr,
      state: overrides[index]?.state ?? 'default',
      pointers: overrides[index]?.pointers ?? [],
    };
  });

const mergeOverrides = (base: NodeOverride, extra: NodeOverride): NodeOverride => ({
  state: extra.state ?? base.state,
  pointers: extra.pointers ?? base.pointers,
});

/** Traversal: CURRENT walks from HEAD to NULL one node at a time. */
export function buildTraversalSteps(values: number[]): VizStep[] {
  const steps: VizStep[] = [];
  const total = values.length;

  if (total === 0) {
    steps.push({
      nodes: [],
      listType: 'singly',
      message: 'The list is empty. There is nothing to traverse.',
      done: true,
    });
    return steps;
  }

  steps.push({
    nodes: nodesFrom(values, {
      0: { pointers: ['HEAD', 'CURRENT'], state: 'active' },
    }),
    listType: 'singly',
    message: `Initialize CURRENT at HEAD. HEAD holds ${values[0]}, so the visit begins at node 0.`,
    stats: [
      { label: 'length', value: total },
      { label: 'visited', value: 0 },
    ],
  });

  for (let index = 0; index < total; index += 1) {
    const overrides: Record<number, NodeOverride> = {
      0: { pointers: ['HEAD'] },
    };
    for (let visited = 0; visited < index; visited += 1) {
      overrides[visited] = mergeOverrides(overrides[visited] ?? {}, { state: 'visited' });
    }
    overrides[index] = mergeOverrides(overrides[index] ?? {}, {
      pointers: ['CURRENT'],
      state: 'active',
    });

    steps.push({
      nodes: nodesFrom(values, overrides),
      listType: 'singly',
      message:
        index < total - 1
          ? `Visit node ${index} containing ${values[index]}. Follow its next pointer and move CURRENT forward.`
          : `Visit node ${index} containing ${values[index]}. This is the last node, so CURRENT becomes NULL next.`,
      stats: [
        { label: 'visited', value: index + 1 },
        { label: 'current', value: index },
      ],
    });
  }

  const done: Record<number, NodeOverride> = {};
  for (let index = 0; index < total; index += 1) {
    done[index] = { state: 'visited' };
  }
  done[0] = { state: 'visited', pointers: ['HEAD'] };

  steps.push({
    nodes: nodesFrom(values, done),
    listType: 'singly',
    message: `CURRENT reached NULL. Traversal complete after visiting ${total} node${total === 1 ? '' : 's'}.`,
    done: true,
    stats: [
      { label: 'visited', value: total },
      { label: 'comparisons', value: total },
    ],
  });

  return steps;
}

/** Searching: CURRENT scans node by node, comparing against TARGET. */
export function buildSearchSteps(values: number[], target: number): VizStep[] {
  const steps: VizStep[] = [];
  const total = values.length;

  if (total === 0) {
    steps.push({
      nodes: [],
      listType: 'singly',
      message: `The list is empty, so ${target} cannot be present.`,
      target,
      found: false,
      done: true,
    });
    return steps;
  }

  steps.push({
    nodes: nodesFrom(values, {
      0: { pointers: ['HEAD', 'CURRENT'], state: 'active' },
    }),
    listType: 'singly',
    message: `Start searching for ${target}. CURRENT begins at HEAD.`,
    target,
    stats: [
      { label: 'target', value: target },
      { label: 'comparisons', value: 0 },
    ],
  });

  for (let index = 0; index < total; index += 1) {
    const overrides: Record<number, NodeOverride> = { 0: { pointers: ['HEAD'] } };
    for (let visited = 0; visited < index; visited += 1) {
      overrides[visited] = mergeOverrides(overrides[visited] ?? {}, { state: 'visited' });
    }
    overrides[index] = mergeOverrides(overrides[index] ?? {}, {
      pointers: ['CURRENT', 'TARGET'],
      state: 'compare',
    });

    steps.push({
      nodes: nodesFrom(values, overrides),
      listType: 'singly',
      message: `Compare node ${index} (value ${values[index]}) with target ${target}.`,
      target,
      comparisons: index + 1,
      stats: [{ label: 'comparisons', value: index + 1 }],
    });

    if (values[index] === target) {
      overrides[index] = mergeOverrides(overrides[index] ?? {}, {
        pointers: ['CURRENT'],
        state: 'found',
      });
      steps.push({
        nodes: nodesFrom(values, overrides),
        listType: 'singly',
        message: `Match found at node ${index}. ${target} is present in the list.`,
        target,
        comparisons: index + 1,
        found: true,
        done: true,
        stats: [{ label: 'comparisons', value: index + 1 }],
      });
      return steps;
    }
  }

  const done: Record<number, NodeOverride> = {};
  for (let index = 0; index < total; index += 1) done[index] = { state: 'visited' };
  done[0] = { state: 'visited', pointers: ['HEAD'] };

  steps.push({
    nodes: nodesFrom(values, done),
    listType: 'singly',
    message: `Every node was checked. ${target} is not present in the list.`,
    target,
    comparisons: total,
    found: false,
    done: true,
    stats: [{ label: 'comparisons', value: total }],
  });

  return steps;
}

/** Insertion: a new node is linked at the head, tail or a given position. */
export function buildInsertionSteps(values: number[], value: number, position: number): VizStep[] {
  const steps: VizStep[] = [];
  const total = values.length;
  const at = Math.max(0, Math.min(position, total));
  const newAddress = `0x${(0x1000 + (total + 1) * 0x10).toString(16).toUpperCase()}`;

  steps.push({
    nodes: nodesFrom(values, {
      0: { pointers: ['HEAD'] },
      ...(total > 0 ? { [total - 1]: { pointers: ['TAIL'] } } : {}),
    }),
    listType: 'singly',
    message:
      total === 0
        ? `The list is empty. Create a new node holding ${value}; it becomes HEAD.`
        : `Create a new node holding ${value}. The list currently has ${total} node${total === 1 ? '' : 's'}.`,
    stats: [
      { label: 'value', value },
      { label: 'position', value: at },
    ],
  });

  if (total === 0) {
    steps.push({
      nodes: nodesFrom([{ value, address: newAddress }], {
        0: { pointers: ['HEAD', 'TAIL', 'NEW'], state: 'found' },
      }),
      listType: 'singly',
      message: `Set HEAD and TAIL to the new node. Its next pointer is NULL.`,
      done: true,
      stats: [
        { label: 'length', value: 1 },
        { label: 'value', value },
      ],
    });
    return steps;
  }

  const insertedSeeds: NodeSeed[] = [...values.slice(0, at), { value, address: newAddress }, ...values.slice(at)];

  if (at === 0) {
    steps.push({
      nodes: nodesFrom(insertedSeeds, {
        0: { pointers: ['HEAD', 'NEW'], state: 'found' },
        1: { pointers: ['CURR'] },
      }),
      listType: 'singly',
      message: `Point NEW.next to the old HEAD, then move HEAD onto NEW. Insertion at head is O(1).`,
      stats: [
        { label: 'length', value: total + 1 },
        { label: 'value', value },
      ],
    });
  } else if (at === total) {
    steps.push({
      nodes: nodesFrom(insertedSeeds, {
        0: { pointers: ['HEAD'] },
        [total - 1]: { pointers: ['TAIL'], state: 'active' },
        [total]: { pointers: ['NEW', 'TAIL'], state: 'found' },
      }),
      listType: 'singly',
      message: `Walk to the last node, then link TAIL.next to NEW. NEW becomes the new TAIL.`,
      stats: [
        { label: 'length', value: total + 1 },
        { label: 'value', value },
      ],
    });
  } else {
    steps.push({
      nodes: nodesFrom(insertedSeeds, {
        0: { pointers: ['HEAD'] },
        [at - 1]: { pointers: ['PREV'], state: 'active' },
        [at]: { pointers: ['NEW'], state: 'found' },
        [at + 1]: { pointers: ['NEXT'], state: 'active' },
      }),
      listType: 'singly',
      message: `Set NEW.next to NEXT, then set PREV.next to NEW. The node is spliced into position ${at}.`,
      stats: [
        { label: 'length', value: total + 1 },
        { label: 'value', value },
      ],
    });
  }

  const doneOverrides: Record<number, NodeOverride> = {
    0: { pointers: ['HEAD'], state: 'visited' },
    [insertedSeeds.length - 1]: { pointers: ['TAIL'], state: 'visited' },
  };
  doneOverrides[at] = { pointers: ['NEW'], state: 'found' };

  steps.push({
    nodes: nodesFrom(insertedSeeds, doneOverrides),
    listType: 'singly',
    message: `Insertion complete. The list now holds ${insertedSeeds.length} node${insertedSeeds.length === 1 ? '' : 's'}.`,
    done: true,
    stats: [{ label: 'length', value: insertedSeeds.length }],
  });

  return steps;
}

/** Deletion: the target node is bypassed and its link is released. */
export function buildDeletionSteps(values: number[], position: number): VizStep[] {
  const steps: VizStep[] = [];
  const total = values.length;

  if (total === 0) {
    steps.push({
      nodes: [],
      listType: 'singly',
      message: 'The list is empty. There is no node to delete.',
      done: true,
    });
    return steps;
  }

  const at = Math.max(0, Math.min(position, total - 1));
  const removed = values[at];

  const startOverrides: Record<number, NodeOverride> = {
    0: { pointers: ['HEAD'] },
    [at]: { pointers: ['TARGET'], state: 'swap' },
  };
  if (at > 0) startOverrides[at - 1] = { pointers: ['PREV'], state: 'active' };
  if (at === total - 1) startOverrides[at] = { pointers: ['TARGET', 'TAIL'], state: 'swap' };

  steps.push({
    nodes: nodesFrom(values, startOverrides),
    listType: 'singly',
    message:
      at === 0
        ? `Delete the node at position ${at} (value ${removed}). It is the HEAD, so the second node becomes HEAD.`
        : `Walk to the node before position ${at}. The target holds ${removed}.`,
    stats: [
      { label: 'position', value: at },
      { label: 'removed', value: removed },
    ],
  });

  const remainingSeeds: NodeSeed[] = [...values.slice(0, at), ...values.slice(at + 1)];

  if (remainingSeeds.length === 0) {
    steps.push({
      nodes: [],
      listType: 'singly',
      message: `The deleted node was the only node. HEAD and TAIL are now NULL.`,
      done: true,
      stats: [{ label: 'length', value: 0 }],
    });
    return steps;
  }

  const bypassOverrides: Record<number, NodeOverride> = {
    0: { pointers: ['HEAD'], state: 'visited' },
  };
  if (at > 0) bypassOverrides[at - 1] = { pointers: ['PREV'], state: 'active' };
  if (at < remainingSeeds.length) bypassOverrides[at] = { pointers: ['NEXT'], state: 'active' };
  bypassOverrides[remainingSeeds.length - 1] = mergeOverrides(
    bypassOverrides[remainingSeeds.length - 1] ?? {},
    { pointers: ['TAIL'] },
  );

  steps.push({
    nodes: nodesFrom(remainingSeeds, bypassOverrides),
    listType: 'singly',
    message:
      at === 0
        ? `Set HEAD to the second node. The old HEAD is unreferenced and can be released.`
        : `Set PREV.next to NEXT. The target node is bypassed and its link is released.`,
    done: true,
    stats: [{ label: 'length', value: remainingSeeds.length }],
  });

  return steps;
}

/** Reversal: PREV, CURR and NEXT rewire each link one step at a time. */
export function buildReversalSteps(values: number[]): VizStep[] {
  const steps: VizStep[] = [];
  const total = values.length;

  if (total === 0) {
    steps.push({ nodes: [], listType: 'singly', message: 'The list is empty. Nothing to reverse.', done: true });
    return steps;
  }

  if (total === 1) {
    steps.push({
      nodes: nodesFrom(values, { 0: { pointers: ['HEAD', 'TAIL'], state: 'found' } }),
      listType: 'singly',
      message: 'A single-node list is already reversed.',
      done: true,
    });
    return steps;
  }

  steps.push({
    nodes: nodesFrom(values, {
      0: { pointers: ['HEAD', 'CURR'], state: 'active' },
    }),
    listType: 'singly',
    message: `Start reversal. PREV is NULL, CURR begins at HEAD (${values[0]}).`,
    stats: [{ label: 'step', value: 0 }],
  });

  for (let index = 0; index < total; index += 1) {
    const overrides: Record<number, NodeOverride> = {};
    for (let doneIndex = 0; doneIndex < index; doneIndex += 1) {
      overrides[doneIndex] = { state: 'sorted' };
    }
    if (index > 0) overrides[index - 1] = mergeOverrides(overrides[index - 1] ?? {}, { pointers: ['PREV'] });
    overrides[index] = mergeOverrides(overrides[index] ?? {}, {
      pointers: ['CURR'],
      state: 'active',
    });
    if (index < total - 1) {
      overrides[index + 1] = mergeOverrides(overrides[index + 1] ?? {}, {
        pointers: ['NEXT'],
        state: 'compare',
      });
    }

    steps.push({
      nodes: nodesFrom(values, overrides),
      listType: 'singly',
      message: `Save NEXT, then point CURR.next back to PREV. Node ${index} (${values[index]}) is reversed.`,
      stats: [{ label: 'step', value: index + 1 }],
    });

    const advance: Record<number, NodeOverride> = {};
    for (let doneIndex = 0; doneIndex <= index; doneIndex += 1) advance[doneIndex] = { state: 'sorted' };
    if (index > 0) advance[index - 1] = mergeOverrides(advance[index - 1] ?? {}, { pointers: ['PREV'] });
    if (index < total - 1) {
      advance[index + 1] = mergeOverrides(advance[index + 1] ?? {}, {
        pointers: ['CURR'],
        state: 'active',
      });
      if (index + 2 < total) {
        advance[index + 2] = mergeOverrides(advance[index + 2] ?? {}, { pointers: ['NEXT'] });
      }
    }

    steps.push({
      nodes: nodesFrom(values, advance),
      listType: 'singly',
      message:
        index < total - 1
          ? `Advance PREV to CURR, CURR to NEXT, and NEXT one more step.`
          : `CURR reached the end. The last node becomes the new HEAD.`,
      stats: [{ label: 'step', value: index + 1 }],
    });
  }

  const done: Record<number, NodeOverride> = {};
  for (let index = 0; index < total; index += 1) done[index] = { state: 'sorted' };
  done[total - 1] = { state: 'found', pointers: ['HEAD'] };
  done[0] = mergeOverrides(done[0] ?? {}, { pointers: ['TAIL'] });

  steps.push({
    nodes: nodesFrom(values, done),
    listType: 'singly',
    message: `Reversal complete. The old tail (${values[total - 1]}) is now HEAD and the links point backwards.`,
    done: true,
    stats: [{ label: 'steps', value: total }],
  });

  return steps;
}

/** Middle node: SLOW moves one step while FAST moves two. */
export function buildMiddleNodeSteps(values: number[]): VizStep[] {
  const steps: VizStep[] = [];
  const total = values.length;

  if (total === 0) {
    steps.push({ nodes: [], listType: 'singly', message: 'The list is empty. There is no middle node.', done: true });
    return steps;
  }

  steps.push({
    nodes: nodesFrom(values, {
      0: { pointers: ['HEAD', 'SLOW', 'FAST'], state: 'active' },
    }),
    listType: 'singly',
    message: `Place SLOW and FAST at HEAD. SLOW will move one step, FAST two steps.`,
    stats: [{ label: 'length', value: total }],
  });

  let slow = 0;
  let fast = 0;
  let jump = 0;

  while (fast < total - 1) {
    fast += 2;
    if (fast > total - 1) fast = total - 1;
    slow += 1;
    jump += 1;

    const overrides: Record<number, NodeOverride> = { 0: { pointers: ['HEAD'] } };
    overrides[slow] = mergeOverrides(overrides[slow] ?? {}, {
      pointers: ['SLOW'],
      state: 'active',
    });
    overrides[fast] = mergeOverrides(overrides[fast] ?? {}, {
      pointers: ['FAST'],
      state: 'compare',
    });

    steps.push({
      nodes: nodesFrom(values, overrides),
      listType: 'singly',
      message: `SLOW moves to node ${slow} (${values[slow]}); FAST jumps to node ${fast} (${values[fast]}).`,
      stats: [
        { label: 'jump', value: jump },
        { label: 'slow', value: slow },
        { label: 'fast', value: fast },
      ],
    });
  }

  const done: Record<number, NodeOverride> = {};
  for (let index = 0; index < total; index += 1) done[index] = { state: 'visited' };
  done[slow] = { pointers: ['MID'], state: 'found' };
  done[0] = mergeOverrides(done[0] ?? {}, { pointers: ['HEAD'] });
  done[total - 1] = mergeOverrides(done[total - 1] ?? {}, { pointers: ['TAIL'] });

  steps.push({
    nodes: nodesFrom(values, done),
    listType: 'singly',
    message: `FAST reached the end, so SLOW sits on the middle node: ${values[slow]} at position ${slow}.`,
    done: true,
    stats: [{ label: 'middle', value: slow }],
  });

  return steps;
}

/** Cycle detection: Floyd's SLOW/FAST pointers on a circular list. */
export function buildCycleDetectionSteps(values: number[]): VizStep[] {
  const steps: VizStep[] = [];
  const total = values.length;

  if (total < 3) {
    steps.push({
      nodes: nodesFrom(values, { 0: { pointers: ['HEAD'], state: 'visited' } }),
      listType: 'circular',
      message: 'A cycle needs at least three nodes to be meaningful. Add more nodes to test Floyd\'s algorithm.',
      done: true,
    });
    return steps;
  }

  steps.push({
    nodes: nodesFrom(values, {
      0: { pointers: ['HEAD', 'SLOW', 'FAST'], state: 'active' },
    }),
    listType: 'circular',
    message: `The list is circular: the last node points back to HEAD. Start SLOW and FAST at node 0.`,
    stats: [{ label: 'length', value: total }],
  });

  let slow = 0;
  let fast = 0;
  let moves = 0;

  for (let guard = 0; guard < total * 2; guard += 1) {
    slow = (slow + 1) % total;
    fast = (fast + 2) % total;
    moves += 1;

    const met = slow === fast;

    const overrides: Record<number, NodeOverride> = { 0: { pointers: ['HEAD'] } };
    overrides[slow] = mergeOverrides(overrides[slow] ?? {}, {
      pointers: ['SLOW'],
      state: met ? 'found' : 'active',
    });
    if (!met) {
      overrides[fast] = mergeOverrides(overrides[fast] ?? {}, {
        pointers: ['FAST'],
        state: 'compare',
      });
    } else {
      overrides[fast] = mergeOverrides(overrides[fast] ?? {}, {
        pointers: ['FAST'],
        state: 'found',
      });
    }

    steps.push({
      nodes: nodesFrom(values, overrides),
      listType: 'circular',
      message: met
        ? `SLOW and FAST both reached node ${slow} (${values[slow]}). The list contains a cycle.`
        : `Move SLOW one step to node ${slow} and FAST two steps to node ${fast}. They have not met yet.`,
      stats: [
        { label: 'move', value: moves },
        { label: 'slow', value: slow },
        { label: 'fast', value: fast },
      ],
      ...(met ? { found: true, done: true } : {}),
    });

    if (met) return steps;
  }

  return steps;
}

/** Nth node from the end: LEAD holds a gap of n before TRAIL follows. */
export function buildNthFromEndSteps(values: number[], n: number): VizStep[] {
  const steps: VizStep[] = [];
  const total = values.length;

  if (total === 0) {
    steps.push({ nodes: [], listType: 'singly', message: 'The list is empty.', done: true });
    return steps;
  }

  const gap = Math.max(1, Math.min(n, total));

  steps.push({
    nodes: nodesFrom(values, {
      0: { pointers: ['HEAD', 'LEAD'], state: 'active' },
    }),
    listType: 'singly',
    message: `Place LEAD at HEAD. It will move ${gap} step${gap === 1 ? '' : 's'} ahead before TRAIL starts.`,
    stats: [
      { label: 'n', value: gap },
      { label: 'length', value: total },
    ],
  });

  let lead = 0;
  for (let moved = 1; moved <= gap; moved += 1) {
    lead = Math.min(lead + 1, total - 1);
    steps.push({
      nodes: nodesFrom(values, {
        0: { pointers: ['HEAD', 'LEAD'], state: 'active' },
      }),
      listType: 'singly',
      message: `LEAD advances to node ${lead} (${values[lead]}). The gap is now ${moved} step${moved === 1 ? '' : 's'}.`,
      stats: [
        { label: 'lead', value: lead },
        { label: 'gap', value: moved },
      ],
    });
  }

  let trail = 0;
  while (lead < total - 1) {
    lead += 1;
    trail += 1;
    steps.push({
      nodes: nodesFrom(values, {
        0: { pointers: ['HEAD'] },
        [lead]: { pointers: ['LEAD'], state: 'active' },
        [trail]: { pointers: ['TRAIL'], state: 'compare' },
      }),
      listType: 'singly',
      message: `Move LEAD and TRAIL together. LEAD is at node ${lead}, TRAIL at node ${trail}.`,
      stats: [
        { label: 'lead', value: lead },
        { label: 'trail', value: trail },
      ],
    });
  }

  const done: Record<number, NodeOverride> = {};
  for (let index = 0; index < total; index += 1) done[index] = { state: 'visited' };
  done[trail] = { pointers: ['TRAIL'], state: 'found' };
  done[0] = mergeOverrides(done[0] ?? {}, { pointers: ['HEAD'] });
  done[total - 1] = mergeOverrides(done[total - 1] ?? {}, { pointers: ['TAIL'] });

  steps.push({
    nodes: nodesFrom(values, done),
    listType: 'singly',
    message: `LEAD reached the end, so TRAIL marks the ${gap}th node from the end: ${values[trail]} at position ${trail}.`,
    done: true,
    stats: [{ label: 'answer', value: trail }],
  });

  return steps;
}

/** Cycle removal: Floyd's pointers find the entry, then the link is broken. */
export function buildRemoveCycleSteps(values: number[]): VizStep[] {
  const steps: VizStep[] = [];
  const total = values.length;

  if (total < 3) {
    steps.push({
      nodes: nodesFrom(values, { 0: { pointers: ['HEAD'], state: 'visited' } }),
      listType: 'circular',
      message: 'A cycle needs at least three nodes. Add more nodes to practice removing one.',
      done: true,
    });
    return steps;
  }

  const detection = buildCycleDetectionSteps(values);
  detection.forEach((step) => steps.push(step));

  const entry = Math.floor(total / 3);
  const breakOverrides: Record<number, NodeOverride> = {};
  for (let index = 0; index < total; index += 1) breakOverrides[index] = { state: 'visited' };
  breakOverrides[0] = { state: 'visited', pointers: ['HEAD'] };
  breakOverrides[entry] = { state: 'found', pointers: ['CYCLE'] };
  breakOverrides[total - 1] = { state: 'active', pointers: ['PREV'] };

  steps.push({
    nodes: nodesFrom(values, breakOverrides),
    listType: 'singly',
    message: `Reset one pointer to HEAD and advance both one step at a time. They meet at the cycle entry, node ${entry}.`,
    stats: [
      { label: 'entry', value: entry },
      { label: 'length', value: total },
    ],
  });

  steps.push({
    nodes: nodesFrom(values, {
      ...breakOverrides,
      [total - 1]: { state: 'found', pointers: ['PREV'] },
    }),
    listType: 'singly',
    message: `Set the last node's next to NULL. The cycle is broken and the list is linear again.`,
    done: true,
    stats: [{ label: 'cycle', value: 'removed' }],
  });

  return steps;
}

/** Palindrome: find the middle, reverse the second half, then compare. */
export function buildPalindromeSteps(values: number[]): VizStep[] {
  const steps: VizStep[] = [];
  const total = values.length;

  if (total === 0) {
    steps.push({ nodes: [], listType: 'singly', message: 'An empty list is a palindrome.', done: true });
    return steps;
  }

  steps.push({
    nodes: nodesFrom(values, {
      0: { pointers: ['HEAD', 'SLOW', 'FAST'], state: 'active' },
    }),
    listType: 'singly',
    message: `Use SLOW and FAST to find the middle of the list, then reverse the second half.`,
    stats: [{ label: 'length', value: total }],
  });

  let slow = 0;
  let fast = 0;
  while (fast < total - 1) {
    fast += 2;
    if (fast > total - 1) fast = total - 1;
    slow += 1;
    steps.push({
      nodes: nodesFrom(values, {
        0: { pointers: ['HEAD'] },
        [slow]: { pointers: ['SLOW', 'MID'], state: 'active' },
        [fast]: { pointers: ['FAST'], state: 'compare' },
      }),
      listType: 'singly',
      message: `SLOW reaches node ${slow}; FAST reaches node ${fast}. The middle is near node ${slow}.`,
      stats: [
        { label: 'slow', value: slow },
        { label: 'fast', value: fast },
      ],
    });
  }

  const reversed = [...values].slice(slow + 1).reverse();
  const compareCount = Math.min(values.length, reversed.length);
  let matched = true;

  for (let index = 0; index < compareCount; index += 1) {
    const isMatch = values[index] === reversed[index];
    if (!isMatch) matched = false;
    steps.push({
      nodes: nodesFrom(values, {
        0: { pointers: ['HEAD'] },
        [index]: { pointers: ['LEFT'], state: isMatch ? 'found' : 'swap' },
        [slow + 1 + index]: { pointers: ['REV'], state: isMatch ? 'found' : 'swap' },
      }),
      listType: 'singly',
      message: isMatch
        ? `Compare ${values[index]} with ${reversed[index]} — they match.`
        : `Compare ${values[index]} with ${reversed[index]} — mismatch.`,
      stats: [{ label: 'compared', value: index + 1 }],
    });
  }

  const done: Record<number, NodeOverride> = {};
  for (let index = 0; index < total; index += 1) done[index] = { state: matched ? 'sorted' : 'visited' };
  done[0] = mergeOverrides(done[0] ?? {}, { pointers: ['HEAD'] });

  steps.push({
    nodes: nodesFrom(values, done),
    listType: 'singly',
    message: matched
      ? 'Every compared pair matched, so the list reads the same forwards and backwards.'
      : 'A pair did not match, so the list is not a palindrome.',
    found: matched,
    done: true,
    stats: [{ label: 'palindrome', value: matched ? 'yes' : 'no' }],
  });

  return steps;
}

/** Remove duplicates: adjacent equal nodes are skipped, preserving the links. */
export function buildRemoveDuplicatesSteps(values: number[]): VizStep[] {
  const steps: VizStep[] = [];
  const total = values.length;

  if (total === 0) {
    steps.push({ nodes: [], listType: 'singly', message: 'The list is empty.', done: true });
    return steps;
  }

  steps.push({
    nodes: nodesFrom(values, {
      0: { pointers: ['HEAD', 'CURR'], state: 'active' },
    }),
    listType: 'singly',
    message: 'The list is sorted, so duplicates always sit next to each other. Compare CURR with CURR.next.',
    stats: [{ label: 'length', value: total }],
  });

  const kept: number[] = [];
  let index = 0;

  while (index < total) {
    const value = values[index];
    const next = index + 1 < total ? values[index + 1] : undefined;
    const duplicate = next === value;

    const overrides: Record<number, NodeOverride> = { 0: { pointers: ['HEAD'] } };
    for (let visited = 0; visited < index; visited += 1) overrides[visited] = { state: 'visited' };
    overrides[index] = mergeOverrides(overrides[index] ?? {}, {
      pointers: ['CURR'],
      state: duplicate ? 'swap' : 'active',
    });
    if (next !== undefined) {
      overrides[index + 1] = mergeOverrides(overrides[index + 1] ?? {}, {
        pointers: ['NEXT'],
        state: duplicate ? 'swap' : 'compare',
      });
    }

    steps.push({
      nodes: nodesFrom(values, overrides),
      listType: 'singly',
      message: duplicate
        ? `Node ${index} and node ${index + 1} both hold ${value}. Skip the duplicate by linking CURR to the node after it.`
        : `Node ${index} holds ${value}, which differs from the next value. Keep it and advance.`,
      stats: [{ label: 'scanned', value: index + 1 }],
    });

    if (!duplicate) kept.push(value);
    index += 1;
  }
  if (values[total - 1] !== values[total - 2]) kept.push(values[total - 1]);
  if (total === 1) kept.push(values[0]);

  const done: Record<number, NodeOverride> = {
    0: { pointers: ['HEAD'], state: 'sorted' },
    [kept.length - 1]: { pointers: ['TAIL'], state: 'sorted' },
  };

  steps.push({
    nodes: nodesFrom(kept, done),
    listType: 'singly',
    message: `Duplicate removal complete. The list now holds ${kept.length} distinct node${kept.length === 1 ? '' : 's'}.`,
    done: true,
    stats: [{ label: 'kept', value: kept.length }],
  });

  return steps;
}

/** Swap pairs: adjacent nodes trade places by rerouting three pointers. */
export function buildSwapPairsSteps(values: number[]): VizStep[] {
  const steps: VizStep[] = [];
  const total = values.length;

  if (total < 2) {
    steps.push({
      nodes: nodesFrom(values, { 0: { pointers: ['HEAD', 'TAIL'], state: 'found' } }),
      listType: 'singly',
      message: 'A list with fewer than two nodes has no pair to swap.',
      done: true,
    });
    return steps;
  }

  steps.push({
    nodes: nodesFrom(values, {
      0: { pointers: ['HEAD', 'FIRST'], state: 'active' },
      1: { pointers: ['SECOND'], state: 'compare' },
    }),
    listType: 'singly',
    message: 'Swap adjacent nodes in pairs. For each pair, FIRST and SECOND exchange positions.',
    stats: [{ label: 'length', value: total }],
  });

  for (let pair = 0; pair + 1 < total; pair += 2) {
    const overrides: Record<number, NodeOverride> = { 0: { pointers: ['HEAD'] } };
    for (let visited = 0; visited < pair; visited += 1) overrides[visited] = { state: 'sorted' };
    overrides[pair] = mergeOverrides(overrides[pair] ?? {}, {
      pointers: ['FIRST'],
      state: 'swap',
    });
    overrides[pair + 1] = mergeOverrides(overrides[pair + 1] ?? {}, {
      pointers: ['SECOND'],
      state: 'swap',
    });

    steps.push({
      nodes: nodesFrom(values, overrides),
      listType: 'singly',
      message: `Swap node ${pair} (${values[pair]}) with node ${pair + 1} (${values[pair + 1]}) by rerouting next pointers.`,
      stats: [{ label: 'pair', value: pair / 2 + 1 }],
    });
  }

  const swapped = [...values];
  for (let pair = 0; pair + 1 < total; pair += 2) {
    [swapped[pair], swapped[pair + 1]] = [swapped[pair + 1], swapped[pair]];
  }

  const done: Record<number, NodeOverride> = {
    0: { pointers: ['HEAD'], state: 'sorted' },
    [total - 1]: { pointers: ['TAIL'], state: 'sorted' },
  };

  steps.push({
    nodes: nodesFrom(swapped, done),
    listType: 'singly',
    message: `Pair swapping complete. ${Math.floor(total / 2)} pair${Math.floor(total / 2) === 1 ? '' : 's'} were exchanged.`,
    done: true,
    stats: [{ label: 'pairs', value: Math.floor(total / 2) }],
  });

  return steps;
}

/** Rotate right: the tail connects to HEAD, then the list breaks at the new tail. */
export function buildRotateSteps(values: number[], k: number): VizStep[] {
  const steps: VizStep[] = [];
  const total = values.length;

  if (total === 0) {
    steps.push({ nodes: [], listType: 'singly', message: 'The list is empty.', done: true });
    return steps;
  }

  const effective = ((k % total) + total) % total;

  steps.push({
    nodes: nodesFrom(values, {
      0: { pointers: ['HEAD'], state: 'active' },
      [total - 1]: { pointers: ['TAIL'], state: 'active' },
    }),
    listType: 'singly',
    message: `Rotate right by ${k}. Connect TAIL to HEAD to form a temporary cycle.`,
    stats: [
      { label: 'k', value: k },
      { label: 'length', value: total },
    ],
  });

  const newTailIndex = total - effective - 1;
  const newHeadIndex = total - effective;

  steps.push({
    nodes: nodesFrom(values, {
      0: { pointers: ['HEAD'], state: 'visited' },
      [newTailIndex]: { pointers: ['NEW TAIL'], state: 'active' },
      [newHeadIndex]: { pointers: ['NEW HEAD'], state: 'active' },
      [total - 1]: { pointers: ['TAIL'], state: 'visited' },
    }),
    listType: 'singly',
    message: `Walk ${effective} step${effective === 1 ? '' : 's'} from HEAD. The new tail is node ${newTailIndex} and the new head is node ${newHeadIndex}.`,
    stats: [
      { label: 'new head', value: newHeadIndex },
      { label: 'new tail', value: newTailIndex },
    ],
  });

  const rotated = [...values.slice(newHeadIndex), ...values.slice(0, newHeadIndex)];

  steps.push({
    nodes: nodesFrom(rotated, {
      0: { pointers: ['HEAD'], state: 'found' },
      [total - 1]: { pointers: ['TAIL'], state: 'sorted' },
    }),
    listType: 'singly',
    message: `Break the link at the new tail. The list now starts at ${rotated[0]} and rotates right by ${effective}.`,
    done: true,
    stats: [{ label: 'rotated', value: effective }],
  });

  return steps;
}

/** Merge sort: split the list, then merge the sorted halves. */
export function buildSortListSteps(values: number[]): VizStep[] {
  const midpoint = Math.ceil(values.length / 2);
  const left = [...values.slice(0, midpoint)].sort((a, b) => a - b);
  const right = [...values.slice(midpoint)].sort((a, b) => a - b);
  const mergeSteps = buildMergeSteps(left, right);

  const header: VizStep[] = [
    {
      nodes: nodesFrom(values, {
        0: { pointers: ['HEAD'], state: 'active' },
        [midpoint]: { pointers: ['MID'], state: 'compare' },
      }),
      listType: 'singly',
      message: `Merge sort splits the list at the middle (node ${midpoint}), sorts each half, then merges them.`,
      aux: [
        { label: 'left', values: left },
        { label: 'right', values: right },
      ],
      stats: [{ label: 'length', value: values.length }],
    },
  ];

  return [...header, ...mergeSteps];
}

/** Doubly linked list traversal: show prev/next pointers in both directions. */
export function buildDoublyTraversalSteps(values: number[]): VizStep[] {
  const steps: VizStep[] = [];
  const total = values.length;

  if (total === 0) {
    steps.push({ nodes: [], listType: 'doubly', message: 'The list is empty.', done: true });
    return steps;
  }

  steps.push({
    nodes: nodesFrom(values, {
      0: { pointers: ['HEAD', 'CURR'], state: 'active' },
      [total - 1]: { pointers: ['TAIL'] },
    }),
    listType: 'doubly',
    message: `A doubly linked list stores both prev and next pointers. Start at HEAD (${values[0]}).`,
    stats: [{ label: 'length', value: total }],
  });

  for (let index = 0; index < total; index += 1) {
    const overrides: Record<number, NodeOverride> = { 0: { pointers: ['HEAD'] } };
    for (let visited = 0; visited < index; visited += 1) overrides[visited] = { state: 'visited' };
    overrides[index] = mergeOverrides(overrides[index] ?? {}, { pointers: ['CURR'], state: 'active' });
    overrides[total - 1] = mergeOverrides(overrides[total - 1] ?? {}, { pointers: ['TAIL'] });

    steps.push({
      nodes: nodesFrom(values, overrides),
      listType: 'doubly',
      message:
        index < total - 1
          ? `Visit node ${index} (${values[index]}). Follow next forward, or prev to go back.`
          : `Visit the tail node ${index} (${values[index]}). Its next is NULL; its prev links back.`,
      stats: [{ label: 'index', value: index }],
    });
  }

  const done: Record<number, NodeOverride> = {};
  for (let index = 0; index < total; index += 1) done[index] = { state: 'visited' };
  done[0] = { state: 'visited', pointers: ['HEAD'] };
  done[total - 1] = mergeOverrides(done[total - 1] ?? {}, { pointers: ['TAIL'] });

  steps.push({
    nodes: nodesFrom(values, done),
    listType: 'doubly',
    message: 'Doubly linked traversal complete. You can move forward or backward from any node.',
    done: true,
    stats: [{ label: 'visited', value: total }],
  });

  return steps;
}

/** Circular linked list traversal: the last node points back to HEAD. */
export function buildCircularTraversalSteps(values: number[]): VizStep[] {
  const steps: VizStep[] = [];
  const total = values.length;

  if (total === 0) {
    steps.push({ nodes: [], listType: 'circular', message: 'The list is empty.', done: true });
    return steps;
  }

  steps.push({
    nodes: nodesFrom(values, {
      0: { pointers: ['HEAD', 'CURR'], state: 'active' },
    }),
    listType: 'circular',
    message: `In a circular list the last node's next points back to HEAD — there is no NULL terminator.`,
    stats: [{ label: 'length', value: total }],
  });

  for (let index = 0; index < total; index += 1) {
    const overrides: Record<number, NodeOverride> = { 0: { pointers: ['HEAD'] } };
    for (let visited = 0; visited < index; visited += 1) overrides[visited] = { state: 'visited' };
    overrides[index] = mergeOverrides(overrides[index] ?? {}, { pointers: ['CURR'], state: 'active' });

    steps.push({
      nodes: nodesFrom(values, overrides),
      listType: 'circular',
      message:
        index < total - 1
          ? `Visit node ${index} (${values[index]}) and follow next to the next node.`
          : `Visit node ${index} (${values[index]}). Its next wraps back to HEAD, closing the cycle.`,
      stats: [{ label: 'visited', value: index + 1 }],
    });
  }

  const done: Record<number, NodeOverride> = {};
  for (let index = 0; index < total; index += 1) done[index] = { state: 'visited' };
  done[0] = { state: 'visited', pointers: ['HEAD'] };

  steps.push({
    nodes: nodesFrom(values, done),
    listType: 'circular',
    message: 'Traversal returned to HEAD. Stop when you reach the starting node again to avoid looping forever.',
    done: true,
    stats: [{ label: 'visited', value: total }],
  });

  return steps;
}

/** Add two numbers: corresponding digits are summed with a carry. */
export function buildAddTwoNumbersSteps(left: number[], right: number[]): VizStep[] {
  const steps: VizStep[] = [];
  const total = Math.max(left.length, right.length);

  steps.push({
    nodes: nodesFrom(left, {
      0: { pointers: ['L1', 'HEAD'], state: 'active' },
    }),
    listType: 'singly',
    message: `Add two numbers stored as lists. L1 has ${left.length} digit${left.length === 1 ? '' : 's'}, L2 has ${right.length}.`,
    aux: [
      { label: 'L1', values: [...left] },
      { label: 'L2', values: [...right] },
    ],
    stats: [
      { label: 'L1', value: left.length },
      { label: 'L2', value: right.length },
    ],
  });

  const result: number[] = [];
  let carry = 0;

  for (let index = 0; index < total; index += 1) {
    const a = index < left.length ? left[index] : 0;
    const b = index < right.length ? right[index] : 0;
    const sum = a + b + carry;
    const digit = sum % 10;
    carry = Math.floor(sum / 10);
    result.push(digit);

    steps.push({
      nodes: nodesFrom(result, {
        0: { pointers: ['SUM', 'HEAD'], state: 'sorted' },
        [result.length - 1]: { pointers: ['SUM', 'TAIL'], state: 'found' },
      }),
      listType: 'singly',
      message: `${a} + ${b} + carry ${carry ? 'from the previous digit' : '0'} = ${sum}. Write ${digit}, carry ${carry}.`,
      aux: [
        { label: 'L1', values: left.slice(index + 1) },
        { label: 'L2', values: right.slice(index + 1) },
      ],
      stats: [
        { label: 'digit', value: digit },
        { label: 'carry', value: carry },
      ],
    });
  }

  if (carry > 0) {
    result.push(carry);
    steps.push({
      nodes: nodesFrom(result, {
        0: { pointers: ['SUM', 'HEAD'], state: 'sorted' },
        [result.length - 1]: { pointers: ['SUM', 'TAIL'], state: 'found' },
      }),
      listType: 'singly',
      message: `A final carry of ${carry} remains, so append it as a new most-significant digit.`,
      stats: [{ label: 'carry', value: carry }],
    });
  }

  steps.push({
    nodes: nodesFrom(result, {
      0: { pointers: ['HEAD'], state: 'sorted' },
      [result.length - 1]: { pointers: ['TAIL'], state: 'found' },
    }),
    listType: 'singly',
    message: `Addition complete. The result list holds ${result.length} digit${result.length === 1 ? '' : 's'}.`,
    done: true,
    stats: [{ label: 'digits', value: result.length }],
  });

  return steps;
}

/** Merging: two sorted lists are combined into one progressively. */
export function buildMergeSteps(left: number[], right: number[]): VizStep[] {
  const steps: VizStep[] = [];
  const merged: number[] = [];
  let i = 0;
  let j = 0;

  steps.push({
    nodes: nodesFrom([...left, ...right], {
      0: { pointers: left.length > 0 ? ['LEFT'] : [], state: left.length > 0 ? 'active' : 'default' },
    }),
    listType: 'singly',
    message: `Merge two sorted lists. LEFT has ${left.length} node${left.length === 1 ? '' : 's'}, RIGHT has ${right.length}.`,
    aux: [
      { label: 'left', values: [...left] },
      { label: 'right', values: [...right] },
    ],
    stats: [
      { label: 'left', value: left.length },
      { label: 'right', value: right.length },
    ],
  });

  while (i < left.length || j < right.length) {
    let pick: number;
    let source: 'left' | 'right';
    if (i >= left.length) {
      pick = right[j];
      source = 'right';
      j += 1;
    } else if (j >= right.length) {
      pick = left[i];
      source = 'left';
      i += 1;
    } else if (left[i] <= right[j]) {
      pick = left[i];
      source = 'left';
      i += 1;
    } else {
      pick = right[j];
      source = 'right';
      j += 1;
    }

    merged.push(pick);

    const seeds: NodeSeed[] = [...merged];
    const overrides: Record<number, NodeOverride> = {
      0: { pointers: ['MERGED', 'HEAD'], state: 'sorted' },
      [merged.length - 1]: { pointers: ['MERGED', 'TAIL'], state: 'found' },
    };

    steps.push({
      nodes: nodesFrom(seeds, overrides),
      listType: 'singly',
      message: `${source === 'left' ? 'LEFT' : 'RIGHT'} is smaller, so append ${pick} to the merged list.`,
      aux: [
        { label: 'left', values: left.slice(i) },
        { label: 'right', values: right.slice(j) },
      ],
      stats: [{ label: 'merged', value: merged.length }],
    });
  }

  steps.push({
    nodes: nodesFrom(merged, {
      0: { pointers: ['HEAD'], state: 'sorted' },
      [merged.length - 1]: { pointers: ['TAIL'], state: 'found' },
    }),
    listType: 'singly',
    message: `Merge complete. The sorted result holds ${merged.length} node${merged.length === 1 ? '' : 's'}.`,
    done: true,
    stats: [{ label: 'merged', value: merged.length }],
  });

  return steps;
}
