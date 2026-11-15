import { filledStates } from './helpers';
import type { CellState, VizPointer, VizStep } from './types';

export type SearchAlgorithm = 'linear' | 'binary' | 'jump' | 'interpolation' | 'exponential';

const pointer = (index: number, label: string, tone: VizPointer['tone'] = 'blue'): VizPointer => ({
  index,
  label,
  tone,
});

function linearSearch(array: number[], target: number): VizStep[] {
  const steps: VizStep[] = [];
  let comparisons = 0;

  const push = (message: string, states: CellState[], extra: Partial<VizStep> = {}) => {
    steps.push({ array: [...array], states, comparisons, target, ...extra, message });
  };

  push(`Start linear search for ${target}. Scan from index 0 to ${array.length - 1}.`, filledStates(array.length), {
    stats: [
      { label: 'target', value: target },
      { label: 'array length', value: array.length },
    ],
  });

  for (let index = 0; index < array.length; index += 1) {
    comparisons += 1;
    const states = filledStates(array.length, 'eliminated');
    for (let seen = 0; seen < index; seen += 1) states[seen] = 'visited';
    states[index] = 'compare';

    push(`Compare a[${index}] = ${array[index]} with target ${target}.`, states, {
      pointers: [pointer(index, 'i')],
    });

    if (array[index] === target) {
      states[index] = 'found';
      push(`a[${index}] matches ${target}. Found it after ${comparisons} comparison(s).`, [...states], {
        pointers: [pointer(index, 'found', 'green')],
        found: true,
        done: true,
      });
      return steps;
    }
  }

  push(`Scanned every element. ${target} is not present in the array.`, filledStates(array.length, 'visited'), {
    found: false,
    done: true,
  });
  return steps;
}

function binarySearch(array: number[], target: number): VizStep[] {
  const steps: VizStep[] = [];
  let comparisons = 0;

  const push = (
    message: string,
    states: CellState[],
    pointers: VizPointer[],
    extra: Partial<VizStep> = {},
  ) => {
    steps.push({ array: [...array], states, comparisons, target, pointers, ...extra, message });
  };

  let low = 0;
  let high = array.length - 1;

  push(
    `Binary search works on a sorted array. Start with low = ${low} and high = ${high}.`,
    filledStates(array.length),
    [pointer(low, 'low'), pointer(high, 'high', 'orange')],
  );

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const states = filledStates(array.length, 'eliminated');
    for (let index = low; index <= high; index += 1) states[index] = 'default';
    states[mid] = 'compare';
    comparisons += 1;

    push(
      `mid = floor((${low} + ${high}) / 2) = ${mid}. Compare a[${mid}] = ${array[mid]} with ${target}.`,
      states,
      [pointer(low, 'low'), pointer(mid, 'mid', 'orange'), pointer(high, 'high', 'green')],
    );

    if (array[mid] === target) {
      states[mid] = 'found';
      push(`a[${mid}] = ${target}. Found it in ${comparisons} comparison(s).`, [...states], [
        pointer(mid, 'found', 'green'),
      ], { found: true, done: true });
      return steps;
    }

    if (array[mid] < target) {
      push(`a[${mid}] < ${target}, so everything at or left of mid is too small. Move low to ${mid + 1}.`, [...states], [
        pointer(low, 'low'),
        pointer(mid, 'mid', 'orange'),
        pointer(high, 'high', 'green'),
      ]);
      low = mid + 1;
    } else {
      push(`a[${mid}] > ${target}, so everything at or right of mid is too large. Move high to ${mid - 1}.`, [...states], [
        pointer(low, 'low'),
        pointer(mid, 'mid', 'orange'),
        pointer(high, 'high', 'green'),
      ]);
      high = mid - 1;
    }
  }

  push(`low (${low}) has crossed high (${high}). The search space is empty, so ${target} is not present.`, filledStates(array.length, 'eliminated'), [], {
    found: false,
    done: true,
  });
  return steps;
}

function jumpSearch(array: number[], target: number): VizStep[] {
  const steps: VizStep[] = [];
  let comparisons = 0;
  const n = array.length;

  const push = (
    message: string,
    states: CellState[],
    pointers: VizPointer[],
    extra: Partial<VizStep> = {},
  ) => {
    steps.push({ array: [...array], states, comparisons, target, pointers, ...extra, message });
  };

  if (n === 0) {
    steps.push({ array: [], states: [], comparisons, target, message: 'The array is empty.', found: false, done: true });
    return steps;
  }

  const blockSize = Math.max(1, Math.floor(Math.sqrt(n)));
  let previous = 0;
  let current = Math.min(blockSize, n) - 1;

  push(`Jump search uses blocks of size floor(sqrt(${n})) = ${blockSize}. Probe the end of the first block.`, filledStates(n), [
    pointer(previous, 'prev'),
    pointer(current, 'block end', 'orange'),
  ]);

  while (true) {
    comparisons += 1;
    const probeStates = filledStates(n, 'eliminated');
    for (let index = 0; index <= current; index += 1) probeStates[index] = 'visited';
    probeStates[current] = 'compare';
    push(`Compare a[${current}] = ${array[current]} with ${target}.`, probeStates, [
      pointer(current, 'block end', 'orange'),
    ]);

    if (array[current] >= target) break;

    if (current >= n - 1) {
      push(`We reached the last block and a[${current}] < ${target}. ${target} is not present.`, filledStates(n, 'visited'), [], {
        found: false,
        done: true,
      });
      return steps;
    }

    previous = current + 1;
    current = Math.min(current + blockSize, n - 1);
    push(`That block ended before the target. Jump to index ${current}.`, filledStates(n, 'visited'), [
      pointer(previous, 'prev'),
      pointer(current, 'block end', 'orange'),
    ]);
  }

  const scanStates = filledStates(n, 'eliminated');
  for (let index = previous; index <= current; index += 1) scanStates[index] = 'default';
  scanStates[current] = 'compare';
  push(`The target must lie in the block [${previous}, ${current}]. Scan it linearly.`, scanStates, [
    pointer(previous, 'start'),
    pointer(current, 'end', 'orange'),
  ]);

  for (let index = previous; index <= current; index += 1) {
    comparisons += 1;
    const states = filledStates(n, 'eliminated');
    for (let seen = previous; seen < index; seen += 1) states[seen] = 'visited';
    states[index] = 'compare';
    push(`Compare a[${index}] = ${array[index]} with ${target}.`, states, [pointer(index, 'i')]);

    if (array[index] === target) {
      states[index] = 'found';
      push(`Found ${target} at index ${index}.`, [...states], [pointer(index, 'found', 'green')], {
        found: true,
        done: true,
      });
      return steps;
    }

    if (array[index] > target) break;
  }

  push(`The block ended without a match. ${target} is not present.`, filledStates(n, 'eliminated'), [], {
    found: false,
    done: true,
  });
  return steps;
}

function interpolationSearch(array: number[], target: number): VizStep[] {
  const steps: VizStep[] = [];
  let comparisons = 0;

  const push = (
    message: string,
    states: CellState[],
    pointers: VizPointer[],
    extra: Partial<VizStep> = {},
  ) => {
    steps.push({ array: [...array], states, comparisons, target, pointers, ...extra, message });
  };

  let low = 0;
  let high = array.length - 1;

  push(`Interpolation search estimates the likely position instead of always taking the middle.`, filledStates(array.length), [
    pointer(low, 'low'),
    pointer(high, 'high', 'orange'),
  ]);

  while (low <= high && target >= array[low] && target <= array[high]) {
    if (array[high] === array[low]) {
      if (array[low] === target) {
        const states = filledStates(array.length, 'eliminated');
        states[low] = 'found';
        push(`All remaining values are equal. Found ${target} at index ${low}.`, states, [pointer(low, 'found', 'green')], {
          found: true,
          done: true,
        });
        return steps;
      }
      break;
    }

    const estimate = Math.floor(
      low + ((target - array[low]) * (high - low)) / (array[high] - array[low]),
    );
    const probe = Math.min(Math.max(estimate, low), high);
    const states = filledStates(array.length, 'eliminated');
    for (let index = low; index <= high; index += 1) states[index] = 'default';
    states[probe] = 'compare';
    comparisons += 1;

    push(
      `Estimate pos = ${low} + ((${target} - ${array[low]}) × ${high - low}) / (${array[high]} - ${array[low]}) = ${probe}.`,
      states,
      [pointer(low, 'low'), pointer(probe, 'probe', 'orange'), pointer(high, 'high', 'green')],
    );

    if (array[probe] === target) {
      states[probe] = 'found';
      push(`a[${probe}] = ${target}. Found it in ${comparisons} comparison(s).`, [...states], [
        pointer(probe, 'found', 'green'),
      ], { found: true, done: true });
      return steps;
    }

    if (array[probe] < target) {
      push(`a[${probe}] is too small. Move low to ${probe + 1}.`, [...states], [
        pointer(probe, 'probe', 'orange'),
        pointer(high, 'high', 'green'),
      ]);
      low = probe + 1;
    } else {
      push(`a[${probe}] is too large. Move high to ${probe - 1}.`, [...states], [
        pointer(low, 'low'),
        pointer(probe, 'probe', 'orange'),
      ]);
      high = probe - 1;
    }
  }

  push(`${target} is outside the remaining value range. It is not present.`, filledStates(array.length, 'eliminated'), [], {
    found: false,
    done: true,
  });
  return steps;
}

function exponentialSearch(array: number[], target: number): VizStep[] {
  const steps: VizStep[] = [];
  let comparisons = 0;
  const n = array.length;

  const push = (
    message: string,
    states: CellState[],
    pointers: VizPointer[],
    extra: Partial<VizStep> = {},
  ) => {
    steps.push({ array: [...array], states, comparisons, target, pointers, ...extra, message });
  };

  if (n === 0) {
    steps.push({ array: [], states: [], comparisons, target, message: 'The array is empty.', found: false, done: true });
    return steps;
  }

  comparisons += 1;
  push(`Exponential search first checks index 0, then doubles the bound. Compare a[0] = ${array[0]} with ${target}.`, filledStates(n), [
    pointer(0, 'bound'),
  ]);

  if (array[0] === target) {
    push(`Found ${target} at index 0.`, ['found', ...filledStates(n - 1, 'eliminated')], [pointer(0, 'found', 'green')], {
      found: true,
      done: true,
    });
    return steps;
  }

  let bound = 1;
  while (bound < n && array[bound] < target) {
    comparisons += 1;
    const states = filledStates(n, 'eliminated');
    for (let index = 0; index <= bound; index += 1) states[index] = 'visited';
    states[bound] = 'compare';
    push(`a[${bound}] = ${array[bound]} < ${target}. Double the bound to ${bound * 2}.`, states, [
      pointer(bound, 'bound', 'orange'),
    ]);
    bound *= 2;
  }

  const low = Math.floor(bound / 2);
  const high = Math.min(bound, n - 1);
  const rangeStates = filledStates(n, 'eliminated');
  for (let index = low; index <= high; index += 1) rangeStates[index] = 'default';
  push(`The target, if present, lies between index ${low} and ${high}. Run binary search on that range.`, rangeStates, [
    pointer(low, 'low'),
    pointer(high, 'high', 'orange'),
  ]);

  let left = low;
  let right = high;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const states = filledStates(n, 'eliminated');
    for (let index = low; index <= high; index += 1) states[index] = 'default';
    for (let index = left; index <= right; index += 1) states[index] = 'window';
    states[mid] = 'compare';
    comparisons += 1;

    push(`Binary search inside [${left}, ${right}]: mid = ${mid}, a[${mid}] = ${array[mid]}.`, states, [
      pointer(left, 'low'),
      pointer(mid, 'mid', 'orange'),
      pointer(right, 'high', 'green'),
    ]);

    if (array[mid] === target) {
      states[mid] = 'found';
      push(`Found ${target} at index ${mid}.`, [...states], [pointer(mid, 'found', 'green')], {
        found: true,
        done: true,
      });
      return steps;
    }

    if (array[mid] < target) left = mid + 1;
    else right = mid - 1;
  }

  push(`${target} is not present in the array.`, filledStates(n, 'eliminated'), [], { found: false, done: true });
  return steps;
}

const builders: Record<SearchAlgorithm, (array: number[], target: number) => VizStep[]> = {
  linear: linearSearch,
  binary: binarySearch,
  jump: jumpSearch,
  interpolation: interpolationSearch,
  exponential: exponentialSearch,
};

export const buildSearchSteps = (
  algorithm: SearchAlgorithm,
  array: number[],
  target: number,
): VizStep[] => builders[algorithm](array, target);
