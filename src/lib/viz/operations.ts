import { filledStates } from './helpers';
import type { VizStep } from './types';

export type ArrayOperation = 'traverse' | 'access' | 'update' | 'insert' | 'delete';

const invalid = (array: number[], message: string): VizStep[] => [
  { array: [...array], states: filledStates(array.length), message, done: true, found: false },
];

export function buildOperationSteps(
  operation: ArrayOperation,
  input: number[],
  requestedIndex: number,
  newValue: number,
): VizStep[] {
  const index = Math.trunc(requestedIndex);
  const value = Math.trunc(newValue);

  if (operation === 'traverse') {
    const steps: VizStep[] = [];
    steps.push({
      array: [...input],
      states: filledStates(input.length),
      message: `Traverse every element once, from index 0 to ${input.length - 1}.`,
      comparisons: 0,
      swaps: 0,
    });

    for (let position = 0; position < input.length; position += 1) {
      const states = filledStates(input.length, 'eliminated');
      for (let seen = 0; seen < position; seen += 1) states[seen] = 'visited';
      states[position] = 'active';
      steps.push({
        array: [...input],
        states,
        pointers: [{ index: position, label: 'i' }],
        message: `Visit a[${position}] = ${input[position]}. Traversal is O(n) because every element is touched once.`,
        comparisons: position + 1,
        swaps: 0,
        done: position === input.length - 1,
      });
    }
    return steps;
  }

  if (operation === 'access') {
    if (index < 0 || index >= input.length) {
      return invalid(input, `Index ${index} is out of bounds. Valid indices are 0 to ${input.length - 1}.`);
    }
    const states = filledStates(input.length, 'eliminated');
    states[index] = 'found';
    return [
      {
        array: [...input],
        states: filledStates(input.length),
        message: `Access a[${index}] directly using the address formula. No scanning is required.`,
        comparisons: 0,
        swaps: 0,
      },
      {
        array: [...input],
        states,
        pointers: [{ index, label: 'a[i]', tone: 'green' }],
        message: `a[${index}] = ${input[index]}. Direct access is O(1).`,
        comparisons: 1,
        swaps: 0,
        found: true,
        done: true,
      },
    ];
  }

  if (operation === 'update') {
    if (index < 0 || index >= input.length) {
      return invalid(input, `Index ${index} is out of bounds. Cannot update.`);
    }
    const oldValue = input[index];
    const states = filledStates(input.length);
    states[index] = 'compare';
    const before: VizStep = {
      array: [...input],
      states,
      pointers: [{ index, label: 'update here', tone: 'orange' }],
      message: `Update a[${index}]: currently ${oldValue}, about to become ${value}.`,
      comparisons: 0,
      swaps: 0,
    };
    const updated = [...input];
    updated[index] = value;
    const afterStates = filledStates(updated.length);
    afterStates[index] = 'swap';
    return [
      before,
      {
        array: updated,
        states: afterStates,
        pointers: [{ index, label: 'updated', tone: 'green' }],
        message: `a[${index}] is now ${value}. The old value ${oldValue} is overwritten. Updating one slot is O(1).`,
        comparisons: 1,
        swaps: 1,
        done: true,
      },
    ];
  }

  if (operation === 'insert') {
    if (index < 0 || index > input.length) {
      return invalid(input, `Cannot insert at index ${index}. Valid insertion positions are 0 to ${input.length}.`);
    }
    const steps: VizStep[] = [];
    const working = [...input];

    steps.push({
      array: [...working],
      states: filledStates(working.length),
      message: `Insert ${value} at index ${index}. Every element from index ${index} onward must shift right.`,
      comparisons: 0,
      swaps: 0,
    });

    for (let position = working.length - 1; position >= index; position -= 1) {
      const moved = working[position];
      working[position + 1] = moved;
      const states = filledStates(working.length);
      states[position] = 'swap';
      states[position + 1] = 'active';
      steps.push({
        array: [...working],
        states,
        pointers: [
          { index: position, label: 'from' },
          { index: position + 1, label: 'to', tone: 'orange' },
        ],
        message: `Shift a[${position}] = ${moved} right to index ${position + 1}.`,
        comparisons: 0,
        swaps: 1,
        done: false,
      });
    }

    working[index] = value;
    const states = filledStates(working.length);
    states[index] = 'found';
    steps.push({
      array: [...working],
      states,
      pointers: [{ index, label: 'inserted', tone: 'green' }],
      message: `Place ${value} at index ${index}. Insertion took O(n) shifts in the worst case.`,
      comparisons: 0,
      swaps: 1,
      done: true,
      found: true,
    });
    return steps;
  }

  if (index < 0 || index >= input.length) {
    return invalid(input, `Cannot delete index ${index}. Valid indices are 0 to ${input.length - 1}.`);
  }

  const steps: VizStep[] = [];
  const working = [...input];
  const removed = working[index];
  const removedStates = filledStates(working.length);
  removedStates[index] = 'swap';
  steps.push({
    array: [...working],
    states: removedStates,
    pointers: [{ index, label: 'remove', tone: 'red' }],
    message: `Remove a[${index}] = ${removed}. The gap must be closed by shifting later elements left.`,
    comparisons: 1,
    swaps: 0,
  });

  for (let position = index; position < working.length - 1; position += 1) {
    working[position] = working[position + 1];
    const states = filledStates(working.length);
    states[position] = 'active';
    steps.push({
      array: [...working],
      states,
      pointers: [{ index: position, label: 'write' }],
      message: `Move a[${position + 1}] = ${working[position]} left into index ${position}.`,
      comparisons: 0,
      swaps: 1,
    });
  }

  working.pop();
  const finalStates = filledStates(working.length, 'sorted');
  const finalPointers =
    working.length > 0
      ? [{ index: Math.min(index, working.length - 1), label: 'deleted', tone: 'green' as const }]
      : [];
  steps.push({
    array: [...working],
    states: finalStates,
    pointers: finalPointers,
    message: `${removed} is removed and the array length decreases to ${working.length}. Deletion is O(n) in the worst case.`,
    comparisons: 0,
    swaps: 1,
    done: true,
  });

  return steps;
}
