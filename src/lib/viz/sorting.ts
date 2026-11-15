import { filledStates } from './helpers';
import type { AuxArray, CellState, VizPointer, VizStep } from './types';

export type SortAlgorithm =
  | 'bubble'
  | 'selection'
  | 'insertion'
  | 'merge'
  | 'quick'
  | 'heap'
  | 'shell'
  | 'counting'
  | 'radix'
  | 'bucket';

const pointer = (index: number, label: string, tone: VizPointer['tone'] = 'blue'): VizPointer => ({
  index,
  label,
  tone,
});

function bubbleSort(input: number[]): VizStep[] {
  const a = [...input];
  const steps: VizStep[] = [];
  let comparisons = 0;
  let swaps = 0;

  const emit = (message: string, states: CellState[], extra: Partial<VizStep> = {}) => {
    steps.push({ array: [...a], states, comparisons, swaps, ...extra, message });
  };

  const sortedTail = (count: number, states: CellState[]) => {
    for (let index = a.length - count; index < a.length; index += 1) states[index] = 'sorted';
  };

  emit(`Start bubble sort. Larger values bubble to the right after each pass.`, filledStates(a.length));

  for (let pass = 0; pass < a.length - 1; pass += 1) {
    let swapped = false;
    for (let index = 0; index < a.length - 1 - pass; index += 1) {
      const left = a[index];
      const right = a[index + 1];
      const states = filledStates(a.length);
      sortedTail(pass, states);
      states[index] = 'compare';
      states[index + 1] = 'compare';
      comparisons += 1;

      emit(`Compare a[${index}] = ${left} with a[${index + 1}] = ${right}.`, states, {
        pointers: [pointer(index, 'j'), pointer(index + 1, 'j+1', 'green')],
      });

      if (left > right) {
        a[index] = right;
        a[index + 1] = left;
        swaps += 1;
        swapped = true;
        const swapStates = filledStates(a.length);
        sortedTail(pass, swapStates);
        swapStates[index] = 'swap';
        swapStates[index + 1] = 'swap';
        emit(`${left} > ${right}, so swap them.`, swapStates, {
          pointers: [pointer(index, 'j'), pointer(index + 1, 'j+1', 'green')],
        });
      } else {
        emit(`${left} <= ${right}, so leave them in place.`, states, {
          pointers: [pointer(index, 'j'), pointer(index + 1, 'j+1', 'green')],
        });
      }
    }

    if (!swapped) {
      emit(`No swaps happened during this pass, so the whole array is already sorted.`, filledStates(a.length, 'sorted'), {
        done: true,
      });
      return steps;
    }

    const locked = filledStates(a.length);
    sortedTail(pass + 1, locked);
    emit(`Pass ${pass + 1} complete. Index ${a.length - 1 - pass} is now fixed.`, locked);
  }

  emit(`The array is sorted.`, filledStates(a.length, 'sorted'), { done: true });
  return steps;
}

function selectionSort(input: number[]): VizStep[] {
  const a = [...input];
  const steps: VizStep[] = [];
  let comparisons = 0;
  let swaps = 0;

  const emit = (message: string, states: CellState[], extra: Partial<VizStep> = {}) => {
    steps.push({ array: [...a], states, comparisons, swaps, ...extra, message });
  };

  const sortedPrefix = (count: number, states: CellState[]) => {
    for (let index = 0; index < count; index += 1) states[index] = 'sorted';
  };

  emit(`Start selection sort. Each pass selects the smallest remaining value.`, filledStates(a.length));

  for (let start = 0; start < a.length - 1; start += 1) {
    let minIndex = start;
    const initial = filledStates(a.length);
    sortedPrefix(start, initial);
    initial[minIndex] = 'min';
    emit(`Assume a[${start}] = ${a[start]} is the minimum of the unsorted part.`, initial, {
      pointers: [pointer(start, 'start'), pointer(minIndex, 'min', 'green')],
    });

    for (let index = start + 1; index < a.length; index += 1) {
      const states = filledStates(a.length);
      sortedPrefix(start, states);
      states[minIndex] = 'min';
      states[index] = 'compare';
      comparisons += 1;

      emit(`Compare a[${index}] = ${a[index]} with current minimum ${a[minIndex]}.`, states, {
        pointers: [pointer(minIndex, 'min', 'green'), pointer(index, 'scan')],
      });

      if (a[index] < a[minIndex]) {
        minIndex = index;
        const better = filledStates(a.length);
        sortedPrefix(start, better);
        better[minIndex] = 'min';
        emit(`New minimum: a[${minIndex}] = ${a[minIndex]}.`, better, {
          pointers: [pointer(minIndex, 'min', 'green')],
        });
      }
    }

    if (minIndex !== start) {
      const left = a[start];
      const right = a[minIndex];
      a[start] = right;
      a[minIndex] = left;
      swaps += 1;
      const states = filledStates(a.length);
      sortedPrefix(start + 1, states);
      states[start] = 'swap';
      states[minIndex] = 'swap';
      emit(`Swap a[${start}] = ${left} with the minimum ${right}.`, states, {
        pointers: [pointer(start, 'swap'), pointer(minIndex, 'min', 'green')],
      });
    } else {
      const states = filledStates(a.length);
      sortedPrefix(start + 1, states);
      emit(`The minimum is already at index ${start}, so no swap is needed.`, states);
    }
  }

  emit(`The array is sorted.`, filledStates(a.length, 'sorted'), { done: true });
  return steps;
}

function insertionSort(input: number[]): VizStep[] {
  const a = [...input];
  const steps: VizStep[] = [];
  let comparisons = 0;
  let swaps = 0;

  const emit = (message: string, states: CellState[], extra: Partial<VizStep> = {}) => {
    steps.push({ array: [...a], states, comparisons, swaps, ...extra, message });
  };

  emit(`Start insertion sort. The left side grows as a sorted region.`, filledStates(a.length));

  for (let index = 1; index < a.length; index += 1) {
    const key = a[index];
    let position = index - 1;

    const keyStates = filledStates(a.length);
    for (let done = 0; done < index; done += 1) keyStates[done] = 'sorted';
    keyStates[index] = 'key';
    emit(`Pick a[${index}] = ${key} as the key to insert into the sorted prefix.`, keyStates, {
      pointers: [pointer(index, 'key', 'orange')],
    });

    while (position >= 0) {
      comparisons += 1;
      const states = filledStates(a.length);
      for (let done = 0; done < index; done += 1) states[done] = 'sorted';
      states[position] = 'compare';
      states[index] = 'key';
      emit(`Compare sorted value a[${position}] = ${a[position]} with key ${key}.`, states, {
        pointers: [pointer(position, 'j'), pointer(index, 'key', 'orange')],
      });

      if (a[position] <= key) break;

      a[position + 1] = a[position];
      const shiftStates = filledStates(a.length);
      for (let done = 0; done < index; done += 1) shiftStates[done] = 'sorted';
      shiftStates[position] = 'swap';
      emit(`${a[position]} > ${key}, so shift ${a[position]} one slot right.`, shiftStates, {
        pointers: [pointer(position + 1, 'write')],
      });
      position -= 1;
    }

    a[position + 1] = key;
    const placed = filledStates(a.length);
    for (let done = 0; done <= index; done += 1) placed[done] = 'sorted';
    placed[position + 1] = 'key';
    emit(`Insert key ${key} at index ${position + 1}.`, placed, {
      pointers: [pointer(position + 1, 'inserted', 'green')],
    });
  }

  emit(`The array is sorted.`, filledStates(a.length, 'sorted'), { done: true });
  return steps;
}

function mergeSort(input: number[]): VizStep[] {
  const a = [...input];
  const steps: VizStep[] = [];
  let comparisons = 0;
  const swaps = 0;

  const emit = (message: string, states: CellState[], extra: Partial<VizStep> = {}) => {
    steps.push({ array: [...a], states, comparisons, swaps, ...extra, message });
  };

  emit(`Start merge sort. Divide the array, then merge sorted pieces.`, filledStates(a.length));

  const merge = (low: number, mid: number, high: number) => {
    const left = a.slice(low, mid + 1);
    const right = a.slice(mid + 1, high + 1);
    const aux: AuxArray[] = [
      { label: 'left half', values: [...left] },
      { label: 'right half', values: [...right] },
    ];

    const mergeStates = filledStates(a.length, 'eliminated');
    for (let index = low; index <= high; index += 1) mergeStates[index] = 'window';
    emit(`Merge [${left.join(', ')}] with [${right.join(', ')}].`, mergeStates, { aux });

    let leftIndex = 0;
    let rightIndex = 0;
    let write = low;

    while (leftIndex < left.length && rightIndex < right.length) {
      comparisons += 1;
      const states = filledStates(a.length, 'eliminated');
      for (let index = low; index <= high; index += 1) states[index] = 'window';
      for (let index = low; index < write; index += 1) states[index] = 'sorted';
      states[write] = 'compare';
      emit(
        `Compare left[${leftIndex}] = ${left[leftIndex]} with right[${rightIndex}] = ${right[rightIndex]}. Write the smaller one next.`,
        states,
        { aux },
      );

      if (left[leftIndex] <= right[rightIndex]) {
        a[write] = left[leftIndex];
        leftIndex += 1;
      } else {
        a[write] = right[rightIndex];
        rightIndex += 1;
      }
      write += 1;

      const written = filledStates(a.length, 'eliminated');
      for (let index = low; index <= high; index += 1) written[index] = 'window';
      for (let index = low; index < write; index += 1) written[index] = 'sorted';
      written[write - 1] = 'swap';
      emit(`Wrote ${a[write - 1]} at index ${write - 1}.`, written, { aux });
    }

    while (leftIndex < left.length) {
      a[write] = left[leftIndex];
      leftIndex += 1;
      const states = filledStates(a.length, 'eliminated');
      for (let index = low; index <= high; index += 1) states[index] = 'window';
      for (let index = low; index <= write; index += 1) states[index] = 'sorted';
      states[write] = 'swap';
      emit(`Left half still has values. Copy ${a[write]} to index ${write}.`, states, { aux });
      write += 1;
    }

    while (rightIndex < right.length) {
      a[write] = right[rightIndex];
      rightIndex += 1;
      const states = filledStates(a.length, 'eliminated');
      for (let index = low; index <= high; index += 1) states[index] = 'window';
      for (let index = low; index <= write; index += 1) states[index] = 'sorted';
      states[write] = 'swap';
      emit(`Right half still has values. Copy ${a[write]} to index ${write}.`, states, { aux });
      write += 1;
    }

    const merged = filledStates(a.length, 'eliminated');
    for (let index = low; index <= high; index += 1) merged[index] = 'sorted';
    emit(`Range [${low}, ${high}] is fully merged: [${a.slice(low, high + 1).join(', ')}].`, merged);
  };

  const sort = (low: number, high: number) => {
    if (low >= high) return;
    const mid = Math.floor((low + high) / 2);
    emit(`Split range [${low}, ${high}] at mid = ${mid}.`, filledStates(a.length, 'eliminated').map((state, index) =>
      index >= low && index <= high ? 'window' : state,
    ));
    sort(low, mid);
    sort(mid + 1, high);
    merge(low, mid, high);
  };

  sort(0, a.length - 1);
  emit(`The array is sorted.`, filledStates(a.length, 'sorted'), { done: true });
  return steps;
}

function quickSort(input: number[]): VizStep[] {
  const a = [...input];
  const steps: VizStep[] = [];
  let comparisons = 0;
  let swaps = 0;
  const settled = new Set<number>();

  const baseStates = (): CellState[] =>
    filledStates(a.length).map((state, index) => (settled.has(index) ? 'sorted' : state));

  const emit = (message: string, states: CellState[], extra: Partial<VizStep> = {}) => {
    steps.push({ array: [...a], states, comparisons, swaps, ...extra, message });
  };

  emit(`Start quick sort. We partition around a pivot, then sort each side.`, baseStates());

  const partition = (low: number, high: number): number => {
    const pivot = a[high];
    const choosing = baseStates();
    choosing[high] = 'pivot';
    emit(`Choose a[${high}] = ${pivot} as the pivot.`, choosing, {
      pointers: [pointer(high, 'pivot', 'orange')],
    });

    let boundary = low;
    for (let index = low; index < high; index += 1) {
      const states = baseStates();
      states[high] = 'pivot';
      states[index] = 'compare';
      comparisons += 1;
      emit(`Compare a[${index}] = ${a[index]} with pivot ${pivot}.`, states, {
        pointers: [pointer(index, 'j'), pointer(boundary, 'boundary'), pointer(high, 'pivot', 'orange')],
      });

      if (a[index] < pivot) {
        if (index !== boundary) {
          const left = a[boundary];
          a[boundary] = a[index];
          a[index] = left;
          swaps += 1;
          const swapped = baseStates();
          swapped[high] = 'pivot';
          swapped[boundary] = 'swap';
          swapped[index] = 'swap';
          emit(`${a[index]} < ${pivot}, swap it into the smaller-values region.`, swapped, {
            pointers: [pointer(boundary, 'boundary'), pointer(index, 'j'), pointer(high, 'pivot', 'orange')],
          });
        }
        boundary += 1;
      }
    }

    if (boundary !== high) {
      const left = a[boundary];
      a[boundary] = a[high];
      a[high] = left;
      swaps += 1;
    }

    settled.add(boundary);
    const placed = baseStates();
    placed[boundary] = 'pivot';
    emit(`Place pivot ${pivot} at its final index ${boundary}. Everything left is smaller and everything right is larger.`, placed, {
      pointers: [pointer(boundary, 'pivot', 'orange')],
    });
    return boundary;
  };

  const sort = (low: number, high: number) => {
    if (low > high) return;
    if (low === high) {
      settled.add(low);
      emit(`Single element a[${low}] = ${a[low]} is already in place.`, baseStates());
      return;
    }
    const pivotIndex = partition(low, high);
    sort(low, pivotIndex - 1);
    sort(pivotIndex + 1, high);
  };

  sort(0, a.length - 1);
  emit(`The array is sorted.`, filledStates(a.length, 'sorted'), { done: true });
  return steps;
}

function heapSort(input: number[]): VizStep[] {
  const a = [...input];
  const steps: VizStep[] = [];
  let comparisons = 0;
  let swaps = 0;
  const settled = new Set<number>();

  const baseStates = (): CellState[] =>
    filledStates(a.length).map((state, index) => (settled.has(index) ? 'sorted' : state));

  const emit = (message: string, states: CellState[], extra: Partial<VizStep> = {}) => {
    steps.push({ array: [...a], states, comparisons, swaps, ...extra, message });
  };

  emit(`Start heap sort. First build a max-heap, then repeatedly move the largest value to the end.`, baseStates());

  const heapify = (size: number, root: number) => {
    let largest = root;
    const left = root * 2 + 1;
    const right = root * 2 + 2;

    if (left < size) {
      comparisons += 1;
      const states = baseStates();
      states[root] = 'compare';
      states[left] = 'compare';
      emit(`Compare parent a[${root}] = ${a[root]} with left child a[${left}] = ${a[left]}.`, states, {
        pointers: [pointer(root, 'parent'), pointer(left, 'left child')],
      });
      if (a[left] > a[largest]) largest = left;
    }

    if (right < size) {
      comparisons += 1;
      const states = baseStates();
      states[largest] = 'compare';
      states[right] = 'compare';
      emit(`Compare current largest a[${largest}] = ${a[largest]} with right child a[${right}] = ${a[right]}.`, states, {
        pointers: [pointer(largest, 'largest'), pointer(right, 'right child', 'green')],
      });
      if (a[right] > a[largest]) largest = right;
    }

    if (largest !== root) {
      const leftValue = a[root];
      a[root] = a[largest];
      a[largest] = leftValue;
      swaps += 1;
      const states = baseStates();
      states[root] = 'swap';
      states[largest] = 'swap';
      emit(`${a[largest]} was larger, so swap it with the parent at index ${root}.`, states, {
        pointers: [pointer(root, 'parent'), pointer(largest, 'largest', 'orange')],
      });
      heapify(size, largest);
    }
  };

  for (let root = Math.floor(a.length / 2) - 1; root >= 0; root -= 1) {
    heapify(a.length, root);
  }

  emit(`The max-heap is ready: the largest value is at index 0.`, filledStates(a.length, 'window'));

  for (let end = a.length - 1; end > 0; end -= 1) {
    const leftValue = a[0];
    a[0] = a[end];
    a[end] = leftValue;
    swaps += 1;
    settled.add(end);
    const states = baseStates();
    states[0] = 'swap';
    states[end] = 'sorted';
    emit(`Move the maximum ${a[end]} to index ${end} and shrink the heap.`, states, {
      pointers: [pointer(end, 'sorted', 'green')],
    });
    heapify(end, 0);
  }

  settled.add(0);
  emit(`The array is sorted.`, filledStates(a.length, 'sorted'), { done: true });
  return steps;
}

function shellSort(input: number[]): VizStep[] {
  const a = [...input];
  const steps: VizStep[] = [];
  let comparisons = 0;
  let swaps = 0;

  const emit = (message: string, states: CellState[], extra: Partial<VizStep> = {}) => {
    steps.push({ array: [...a], states, comparisons, swaps, ...extra, message });
  };

  emit(`Start shell sort. We compare values that are far apart, then reduce the gap.`, filledStates(a.length));

  for (let gap = Math.floor(a.length / 2); gap > 0; gap = Math.floor(gap / 2)) {
    emit(`Gap = ${gap}. Values ${gap} slots apart are compared as a sub-array.`, filledStates(a.length, 'window'));

    for (let index = gap; index < a.length; index += 1) {
      const key = a[index];
      let position = index;

      const keyStates = filledStates(a.length);
      keyStates[index] = 'key';
      emit(`Take a[${index}] = ${key} as the key for this gap insertion.`, keyStates, {
        pointers: [pointer(index, 'key', 'orange')],
      });

      while (position >= gap) {
        comparisons += 1;
        const states = filledStates(a.length);
        states[position - gap] = 'compare';
        states[position] = 'key';
        emit(`Compare a[${position - gap}] = ${a[position - gap]} with key ${key}.`, states, {
          pointers: [pointer(position - gap, 'j-gap'), pointer(position, 'key', 'orange')],
        });

        if (a[position - gap] <= key) break;

        a[position] = a[position - gap];
        swaps += 1;
        const shifted = filledStates(a.length);
        shifted[position] = 'swap';
        emit(`Shift ${a[position]} right by ${gap} slot(s).`, shifted, {
          pointers: [pointer(position, 'shifted')],
        });
        position -= gap;
      }

      a[position] = key;
      const placed = filledStates(a.length);
      placed[position] = 'key';
      emit(`Place key ${key} at index ${position}.`, placed, {
        pointers: [pointer(position, 'inserted', 'green')],
      });
    }
  }

  emit(`The array is sorted.`, filledStates(a.length, 'sorted'), { done: true });
  return steps;
}

function countingSort(input: number[]): VizStep[] {
  const a = [...input];
  const steps: VizStep[] = [];
  const comparisons = 0;
  let swaps = 0;

  if (a.length === 0) {
    return [{ array: [], states: [], comparisons, swaps, message: 'The array is empty, so there is nothing to sort.', done: true }];
  }

  const minimum = Math.min(...a);
  const maximum = Math.max(...a);
  const counts = Array(maximum - minimum + 1).fill(0) as number[];

  const emit = (message: string, states: CellState[], extra: Partial<VizStep> = {}) => {
    steps.push({ array: [...a], states, comparisons, swaps, ...extra, message });
  };

  const countAux = (): AuxArray[] => [{ label: `counts for ${minimum}..${maximum}`, values: [...counts] }];

  emit(`Start counting sort. Values range from ${minimum} to ${maximum}, so create ${counts.length} counters.`, filledStates(a.length), {
    aux: countAux(),
  });

  for (let index = 0; index < a.length; index += 1) {
    counts[a[index] - minimum] += 1;
    const states = filledStates(a.length, 'eliminated');
    states[index] = 'active';
    emit(`Count ${a[index]}: the counter for value ${a[index]} becomes ${counts[a[index] - minimum]}.`, states, {
      aux: countAux(),
      pointers: [pointer(index, 'i')],
    });
  }

  let write = 0;
  for (let value = minimum; value <= maximum; value += 1) {
    while (counts[value - minimum] > 0) {
      a[write] = value;
      counts[value - minimum] -= 1;
      swaps += 1;
      const states = filledStates(a.length, 'eliminated');
      for (let index = 0; index < write; index += 1) states[index] = 'sorted';
      states[write] = 'swap';
      emit(`Emit ${value} at index ${write} and decrease its counter.`, states, {
        aux: countAux(),
        pointers: [pointer(write, 'write')],
      });
      write += 1;
    }
  }

  emit(`The array is sorted in linear time because the value range is small.`, filledStates(a.length, 'sorted'), {
    done: true,
  });
  return steps;
}

function radixSort(input: number[]): VizStep[] {
  const origin = [...input];
  const offset = Math.min(0, ...origin);
  const a = origin.map((value) => value - offset);
  const steps: VizStep[] = [];
  const comparisons = 0;
  let swaps = 0;
  const maximum = Math.max(...a);

  const emit = (message: string, states: CellState[], extra: Partial<VizStep> = {}) => {
    steps.push({
      array: a.map((value) => value + offset),
      states,
      comparisons,
      swaps,
      ...extra,
      message,
    });
  };

  emit(`Start radix sort. Process one decimal digit at a time, from least significant to most significant.`, filledStates(a.length));

  for (let place = 1; Math.floor(maximum / place) > 0; place *= 10) {
    const counts = Array(10).fill(0) as number[];
    for (const value of a) counts[Math.floor(value / place) % 10] += 1;
    emit(`Count how many numbers have each digit at place ${place}.`, filledStates(a.length, 'window'), {
      aux: [{ label: `digit counts at ${place}s`, values: [...counts] }],
    });

    for (let digit = 1; digit < 10; digit += 1) counts[digit] += counts[digit - 1];

    const output = Array(a.length).fill(0) as number[];
    for (let index = a.length - 1; index >= 0; index -= 1) {
      const digit = Math.floor(a[index] / place) % 10;
      output[counts[digit] - 1] = a[index];
      counts[digit] -= 1;
    }

    for (let index = 0; index < a.length; index += 1) a[index] = output[index];
    swaps += a.length;
    emit(`Stable pass complete for digit place ${place}. The array is now grouped by that digit while keeping earlier order.`, filledStates(a.length, 'sorted'), {
      aux: [{ label: `stable result at ${place}s`, values: output.map((value) => value + offset) }],
    });
  }

  emit(`The array is sorted.`, filledStates(a.length, 'sorted'), { done: true });
  return steps;
}

function bucketSort(input: number[]): VizStep[] {
  const a = [...input];
  const steps: VizStep[] = [];
  const comparisons = 0;
  let swaps = 0;
  const bucketCount = Math.max(1, Math.ceil(Math.sqrt(a.length)));
  const minimum = Math.min(...a);
  const maximum = Math.max(...a);
  const width = (maximum - minimum + 1) / bucketCount;

  const emit = (message: string, states: CellState[], extra: Partial<VizStep> = {}) => {
    steps.push({ array: [...a], states, comparisons, swaps, ...extra, message });
  };

  const buckets: number[][] = Array.from({ length: bucketCount }, () => []);
  for (const value of a) {
    const bucketIndex = Math.min(bucketCount - 1, Math.floor((value - minimum) / width));
    buckets[bucketIndex].push(value);
  }

  const bucketAux = (): AuxArray[] =>
    buckets.map((bucket, index) => ({ label: `bucket ${index}`, values: [...bucket] }));

  emit(`Scatter values into ${bucketCount} buckets based on their value range.`, filledStates(a.length, 'visited'), {
    aux: bucketAux(),
  });

  for (let index = 0; index < buckets.length; index += 1) {
    if (buckets[index].length === 0) {
      emit(`Bucket ${index} is empty, so nothing to sort.`, filledStates(a.length, 'visited'), { aux: bucketAux() });
      continue;
    }
    buckets[index].sort((left, right) => left - right);
    swaps += buckets[index].length;
    emit(`Sort bucket ${index} internally: [${buckets[index].join(', ')}].`, filledStates(a.length, 'visited'), {
      aux: bucketAux(),
    });
  }

  let write = 0;
  for (let index = 0; index < buckets.length; index += 1) {
    for (const value of buckets[index]) {
      a[write] = value;
      const states = filledStates(a.length, 'eliminated');
      for (let done = 0; done < write; done += 1) states[done] = 'sorted';
      states[write] = 'swap';
      emit(`Concatenate bucket ${index}: write ${value} at index ${write}.`, states, {
        aux: bucketAux(),
        pointers: [pointer(write, 'write')],
      });
      write += 1;
    }
  }

  emit(`The array is sorted. Bucket sort is fast when values are evenly distributed.`, filledStates(a.length, 'sorted'), {
    done: true,
  });
  return steps;
}

const builders: Record<SortAlgorithm, (array: number[]) => VizStep[]> = {
  bubble: bubbleSort,
  selection: selectionSort,
  insertion: insertionSort,
  merge: mergeSort,
  quick: quickSort,
  heap: heapSort,
  shell: shellSort,
  counting: countingSort,
  radix: radixSort,
  bucket: bucketSort,
};

export const buildSortSteps = (algorithm: SortAlgorithm, array: number[]): VizStep[] =>
  builders[algorithm](array);
