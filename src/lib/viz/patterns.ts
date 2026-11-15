import { clamp, filledStates } from './helpers';
import type { AuxArray, CellState, VizStat, VizStep } from './types';

export type PatternKind = 'two-pointers' | 'sliding-window' | 'prefix-sum' | 'frequency' | 'kadane';

export function buildPatternSteps(kind: PatternKind, input: number[], parameter: number): VizStep[] {
  const steps: VizStep[] = [];

  if (kind === 'two-pointers') {
    const array = [...input].sort((left, right) => left - right);
    const target = Math.trunc(parameter);
    let left = 0;
    let right = array.length - 1;
    let comparisons = 0;

    const emit = (message: string, states: CellState[], extra: Partial<VizStep> = {}) => {
      steps.push({
        array: [...array],
        states,
        comparisons,
        target,
        ...extra,
        message,
      });
    };

    emit(`The array is sorted so the two-pointer technique can work. Look for a pair that adds up to ${target}.`, filledStates(array.length), {
      stats: [
        { label: 'target', value: target },
        { label: 'array length', value: array.length },
      ],
      pointers: [
        { index: left, label: 'left', tone: 'blue' },
        { index: right, label: 'right', tone: 'green' },
      ],
    });

    while (left < right) {
      const sum = array[left] + array[right];
      comparisons += 1;
      const states = filledStates(array.length, 'eliminated');
      for (let index = left; index <= right; index += 1) states[index] = 'window';
      states[left] = 'compare';
      states[right] = 'compare';

      emit(`a[${left}] + a[${right}] = ${array[left]} + ${array[right]} = ${sum}.`, states, {
        pointers: [
          { index: left, label: 'left', tone: 'blue' },
          { index: right, label: 'right', tone: 'green' },
        ],
      });

      if (sum === target) {
        states[left] = 'found';
        states[right] = 'found';
        emit(`Sum equals ${target}, so the pair (${array[left]}, ${array[right]}) is the answer.`, [...states], {
          pointers: [
            { index: left, label: 'left', tone: 'green' },
            { index: right, label: 'right', tone: 'green' },
          ],
          found: true,
          done: true,
        });
        return steps;
      }

      if (sum < target) {
        emit(`Sum ${sum} is too small, so move left forward to increase it.`, states, {
          pointers: [
            { index: left, label: 'left', tone: 'blue' },
            { index: right, label: 'right', tone: 'green' },
          ],
        });
        left += 1;
      } else {
        emit(`Sum ${sum} is too large, so move right backward to decrease it.`, states, {
          pointers: [
            { index: left, label: 'left', tone: 'blue' },
            { index: right, label: 'right', tone: 'green' },
          ],
        });
        right -= 1;
      }
    }

    emit(`The pointers met without finding a pair that sums to ${target}.`, filledStates(array.length, 'eliminated'), {
      found: false,
      done: true,
    });
    return steps;
  }

  if (kind === 'sliding-window') {
    const array = [...input];
    const windowSize = clamp(Math.trunc(parameter) || 1, 1, array.length);
    let sum = 0;
    for (let index = 0; index < windowSize; index += 1) sum += array[index];
    let best = sum;
    let bestStart = 0;
    let comparisons = 0;

    const stats = (): VizStat[] => [
      { label: 'window sum', value: sum },
      { label: 'best sum', value: best },
    ];

    const emit = (message: string, states: CellState[], extra: Partial<VizStep> = {}) => {
      steps.push({ array: [...array], states, comparisons, stats: stats(), ...extra, message });
    };

    const windowStates = (start: number): CellState[] => {
      const states = filledStates(array.length, 'eliminated');
      for (let index = start; index < start + windowSize; index += 1) states[index] = 'window';
      return states;
    };

    const first = windowStates(0);
    emit(`Start with the first window of size ${windowSize}: indices 0 to ${windowSize - 1}, sum = ${sum}.`, first, {
      pointers: [
        { index: 0, label: 'start' },
        { index: windowSize - 1, label: 'end', tone: 'green' },
      ],
    });

    for (let start = 1; start + windowSize <= array.length; start += 1) {
      comparisons += 1;
      const leaving = array[start - 1];
      const entering = array[start + windowSize - 1];
      sum = sum - leaving + entering;

      const states = windowStates(start);
      states[start + windowSize - 1] = 'active';

      if (sum > best) {
        best = sum;
        bestStart = start;
        emit(`Slide right: remove ${leaving}, add ${entering}. New sum ${sum} is the best so far.`, states, {
          pointers: [
            { index: start, label: 'start' },
            { index: start + windowSize - 1, label: 'end', tone: 'green' },
          ],
        });
      } else {
        emit(`Slide right: remove ${leaving}, add ${entering}. Sum becomes ${sum}.`, states, {
          pointers: [
            { index: start, label: 'start' },
            { index: start + windowSize - 1, label: 'end', tone: 'green' },
          ],
        });
      }
    }

    const finalStates = filledStates(array.length, 'eliminated');
    for (let index = bestStart; index < bestStart + windowSize; index += 1) finalStates[index] = 'found';
    emit(`The maximum sum for a window of size ${windowSize} is ${best}, at indices ${bestStart} to ${bestStart + windowSize - 1}.`, finalStates, {
      found: true,
      done: true,
    });
    return steps;
  }

  if (kind === 'prefix-sum') {
    const array = [...input];
    const rangeEnd = clamp(Math.trunc(parameter) || array.length, 1, array.length);
    const prefix = [0];
    let comparisons = 0;

    const aux = (): AuxArray[] => [{ label: 'prefix', values: [...prefix] }];
    const emit = (message: string, states: CellState[], extra: Partial<VizStep> = {}) => {
      steps.push({ array: [...array], states, comparisons, aux: aux(), ...extra, message });
    };

    emit(`prefix[0] = 0. Build the prefix array so any range sum becomes a subtraction.`, filledStates(array.length));

    for (let index = 0; index < array.length; index += 1) {
      prefix.push(prefix[index] + array[index]);
      comparisons += 1;
      const states = filledStates(array.length, 'eliminated');
      for (let seen = 0; seen <= index; seen += 1) states[seen] = 'visited';
      states[index] = 'active';
      emit(`prefix[${index + 1}] = prefix[${index}] + a[${index}] = ${prefix[index]} + ${array[index]} = ${prefix[index + 1]}.`, states, {
        pointers: [{ index, label: 'i' }],
      });
    }

    const states = filledStates(array.length, 'eliminated');
    for (let index = 0; index < rangeEnd; index += 1) states[index] = 'found';
    emit(`Sum of a[0..${rangeEnd - 1}] = prefix[${rangeEnd}] - prefix[0] = ${prefix[rangeEnd]}. Query answered in O(1).`, states, {
      done: true,
      found: true,
    });
    return steps;
  }

  if (kind === 'frequency') {
    const array = [...input];
    const counts = new Map<number, number>();
    let comparisons = 0;

    const aux = (): AuxArray[] =>
      Array.from(counts.entries()).map(([value, count]) => ({ label: `value ${value}`, values: [count] }));

    const emit = (message: string, states: CellState[], extra: Partial<VizStep> = {}) => {
      steps.push({ array: [...array], states, comparisons, aux: aux(), ...extra, message });
    };

    emit(`Count how many times each value appears. The map starts empty.`, filledStates(array.length), {
      stats: [
        { label: 'array length', value: array.length },
        { label: 'unique values', value: 0 },
      ],
    });

    for (let index = 0; index < array.length; index += 1) {
      const value = array[index];
      counts.set(value, (counts.get(value) ?? 0) + 1);
      comparisons += 1;
      const states = filledStates(array.length, 'eliminated');
      for (let seen = 0; seen <= index; seen += 1) states[seen] = 'visited';
      states[index] = 'active';
      emit(`Read a[${index}] = ${value}. Its count becomes ${counts.get(value)}.`, states, {
        pointers: [{ index, label: 'i' }],
      });
    }

    let bestValue = array[0];
    let bestCount = 0;
    counts.forEach((count, value) => {
      if (count > bestCount) {
        bestCount = count;
        bestValue = value;
      }
    });

    const states = filledStates(array.length);
    for (let index = 0; index < array.length; index += 1) {
      if (array[index] === bestValue) states[index] = 'found';
    }
    emit(`Value ${bestValue} appears ${bestCount} time(s), the highest frequency.`, states, {
      done: true,
      found: true,
      stats: [
        { label: 'unique values', value: counts.size },
        { label: 'most frequent', value: `${bestValue} (${bestCount}×)` },
      ],
    });
    return steps;
  }

  const array = [...input];
  let best = array[0];
  let bestStart = 0;
  let bestEnd = 0;
  let current = array[0];
  let start = 0;
  let comparisons = 0;

  const stats = (): VizStat[] => [
    { label: 'current sum', value: current },
    { label: 'best sum', value: best },
  ];

  const emit = (message: string, states: CellState[], extra: Partial<VizStep> = {}) => {
    steps.push({ array: [...array], states, comparisons, stats: stats(), ...extra, message });
  };

  emit(`Kadane's algorithm: extend the current subarray or restart from the current element, whichever is larger.`, filledStates(array.length), {
    pointers: [{ index: 0, label: 'start' }],
  });

  for (let index = 1; index < array.length; index += 1) {
    comparisons += 1;
    const extend = current + array[index];
    const restart = array[index];
    const states = filledStates(array.length, 'eliminated');
    for (let cursor = start; cursor <= index; cursor += 1) states[cursor] = 'window';
    states[index] = 'compare';

    if (restart > extend) {
      current = restart;
      start = index;
      emit(`a[${index}] = ${array[index]} is larger than extending (${extend}), so start a new subarray here.`, states, {
        pointers: [{ index, label: 'new start', tone: 'orange' }],
      });
    } else {
      current = extend;
      emit(`Extending gives ${extend}, which beats restarting at ${restart}. Keep the current window.`, states, {
        pointers: [
          { index: start, label: 'start' },
          { index, label: 'end', tone: 'green' },
        ],
      });
    }

    if (current > best) {
      best = current;
      bestStart = start;
      bestEnd = index;
      emit(`New best sum: ${best} using indices ${bestStart} to ${bestEnd}.`, states, {
        pointers: [
          { index: bestStart, label: 'best start', tone: 'green' },
          { index: bestEnd, label: 'best end', tone: 'green' },
        ],
      });
    }
  }

  const finalStates = filledStates(array.length, 'eliminated');
  for (let index = bestStart; index <= bestEnd; index += 1) finalStates[index] = 'found';
  emit(`Maximum subarray sum is ${best}, from index ${bestStart} to ${bestEnd}.`, finalStates, {
    done: true,
    found: true,
  });
  return steps;
}
