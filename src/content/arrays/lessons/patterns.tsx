import VizPlayer from '../../../components/viz/VizPlayer';
import { Callout } from '../../../components/lesson/LessonUI';
import { buildPatternSteps } from '../../../lib/viz/patterns';
import type { AlgorithmLessonData } from '../algorithmLesson';
import {
  frequencyCode,
  kadaneCode,
  prefixSumCode,
  slidingWindowCode,
  twoPointersCode,
} from '../code';
import { pseudocode } from '../pseudocode';

export const twoPointersLesson: AlgorithmLessonData = {
  objectives: [
    'Explain the two-pointer invariant on a sorted array.',
    'Decide which pointer to move from the current sum.',
    'Recognize problems that reduce to a pair-sum query.',
    'Prove that moving one pointer does not skip a valid answer.',
  ],
  concept: (
    <>
      <p>
        The <strong>two-pointer technique</strong> keeps two indices moving through an array, usually from opposite
        ends. It works when the problem has structure that lets you eliminate one possibility per movement.
      </p>
      <p>
        A classic example is finding two values in a <strong>sorted</strong> array that add up to a target. If the
        current sum is too small, the left pointer must move right; if it is too large, the right pointer must move
        left. One of the two values is therefore fixed at every step.
      </p>
    </>
  ),
  intuition: (
    <>
      <p>
        Imagine a long shelf of sorted prices with a shopper at each end. If the two prices add up to more than the
        budget, the only way to reduce the sum is to move the right shopper inward to a cheaper item. If the sum is
        below budget, the left shopper must move to a more expensive item.
      </p>
      <p>
        Each movement discards a whole row of possible pairs, so the pointers together make only O(n) moves.
      </p>
    </>
  ),
  steps: [
    { title: 'Sort if needed', detail: 'The pair-sum pattern needs the array in ascending order.' },
    { title: 'Place the pointers', detail: 'left = 0 and right = n - 1.' },
    { title: 'Compute the sum', detail: 'Add A[left] and A[right].' },
    { title: 'Found', detail: 'If the sum equals the target, return both indices.' },
    { title: 'Sum too small', detail: 'Move left rightward to increase the sum.' },
    { title: 'Sum too large', detail: 'Move right leftward to decrease the sum.' },
    { title: 'Pointers meet', detail: 'If left reaches right without a match, no pair exists.' },
  ],
  visual: (
    <VizPlayer
      title="Two Pointers Visualizer"
      description="Blue is the left pointer, green is the right pointer. The dimmed region is outside the active candidate range."
      buildSteps={(array, target) => buildPatternSteps('two-pointers', array, target)}
      initialArray={[1, 2, 3, 4, 6, 8, 11]}
      initialTarget={10}
      targetLabel="Target sum"
      showTarget
      sortInput
      accent="blue"
      note="Custom input is sorted automatically because the technique relies on ordering."
    />
  ),
  pseudocode: pseudocode.twoPointers,
  code: twoPointersCode,
  codeNote:
    'The pair (4, 6) is found by moving left from 1 to 4 while the right pointer stays at 6. The algorithm never revisits a discarded pair.',
  complexity: [
    { operation: 'Time', best: 'O(1)', average: 'O(n)', worst: 'O(n)', space: 'O(1)' },
    { operation: 'Sorting prerequisite', best: '—', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)' },
  ],
  properties: [
    { label: 'Time', value: 'O(n)', tone: 'green' },
    { label: 'Space', value: 'O(1)', tone: 'green' },
    { label: 'Sorted data needed', value: 'Yes (for pair sum)', tone: 'orange' },
    { label: 'Pointer moves', value: 'At most n', tone: 'blue' },
  ],
  advantages: ['Linear scan with constant extra memory.', 'Simple to reason about and to implement.', 'Generalizes to deduplication, partitioning and container problems.'],
  limitations: ['Often requires sorted input or a monotonic property.', 'Not every two-index problem has a valid pointer movement rule.', 'The proof of correctness depends on the ordering invariant.'],
  extra: (
    <Callout tone="blue" title="Why it is safe to move a pointer">
      With sorted values, if A[left] + A[right] is too small, then A[left] paired with any value at or left of
      right is also too small. Moving left is therefore safe: no valid pair is skipped. The mirrored argument holds
      when the sum is too large.
    </Callout>
  ),
  mistakes: [
    'Using two pointers on an unsorted array for a pair-sum problem.',
    'Accidentally allowing left to cross right and counting the same element twice.',
    'Moving both pointers at once and skipping potential answers.',
    'Forgetting the case where the target is met immediately.',
  ],
  takeaways: [
    'Two pointers turn a quadratic pair search into a linear scan.',
    'The movement rule must be justified by monotonicity or ordering.',
    'Stop when the pointers meet or cross.',
  ],
};

export const slidingWindowLesson: AlgorithmLessonData = {
  objectives: [
    'Explain a fixed-size sliding window.',
    'Update the window sum incrementally instead of recomputing it.',
    'Track the best window across the scan.',
    'Extend the idea to variable-size windows.',
  ],
  concept: (
    <>
      <p>
        A <strong>sliding window</strong> maintains a contiguous range of the array and moves it across the data.
        Instead of recomputing the range from scratch at every position, it subtracts the element that leaves and
        adds the element that enters.
      </p>
      <p>
        For a fixed window of size k, there are n - k + 1 windows. Each slide costs O(1), so finding the maximum
        window sum takes O(n) time instead of O(n·k).
      </p>
    </>
  ),
  intuition: (
    <>
      <p>
        Think of looking at a row of numbers through a cardboard frame that is k slots wide. You slide the frame one
        slot to the right. One number disappears from the left edge, and one new number appears at the right edge;
        everything else is unchanged.
      </p>
      <p>
        That is why the sum can be updated with one subtraction and one addition. Recomputing all k values would
        waste the fact that most of the window is identical to the previous one.
      </p>
    </>
  ),
  steps: [
    { title: 'Build the first window', detail: 'Sum A[0] through A[k-1].' },
    { title: 'Record the best', detail: 'The first window is the best seen so far.' },
    { title: 'Slide right', detail: 'Subtract the element leaving the left edge and add the new right element.' },
    { title: 'Compare', detail: 'If the new sum is larger, update the best and remember the window start.' },
    { title: 'Repeat', detail: 'Continue until the window reaches the end of the array.' },
    { title: 'Report', detail: 'Return the best sum and optionally the winning window.' },
  ],
  visual: (
    <VizPlayer
      title="Sliding Window Visualizer"
      description="The blue region is the current window. The stats show the current sum and the best sum discovered so far."
      buildSteps={(array, target) => buildPatternSteps('sliding-window', array, target)}
      initialArray={[2, 1, 5, 1, 3, 2]}
      initialTarget={3}
      targetLabel="Window size"
      showTarget
      accent="green"
      note="The window size is clamped to the array length if you enter a larger value."
    />
  ),
  pseudocode: pseudocode.slidingWindow,
  code: slidingWindowCode,
  codeNote:
    'For variable-size windows, the right pointer expands the window and the left pointer shrinks it while a condition is violated, giving the classic O(n) two-pointer loop.',
  complexity: [
    { operation: 'Fixed window scan', best: 'O(n)', average: 'O(n)', worst: 'O(n)', space: 'O(1)' },
    { operation: 'Naive recompute', best: 'O(n·k)', average: 'O(n·k)', worst: 'O(n·k)', space: 'O(1)' },
  ],
  properties: [
    { label: 'Time', value: 'O(n)', tone: 'green' },
    { label: 'Space', value: 'O(1)', tone: 'green' },
    { label: 'Window', value: 'Contiguous', tone: 'blue' },
    { label: 'Incremental update', value: 'Subtract + add', tone: 'orange' },
  ],
  advantages: ['Avoids recomputing overlapping ranges.', 'Linear time for fixed-size window problems.', 'The same pattern handles variable-size constraints.'],
  limitations: ['Only applies to contiguous ranges.', 'Variable-size windows need a clear expand/shrink condition.', 'Window size must be clamped when it exceeds n.'],
  extra: (
    <Callout tone="green" title="Variable-size windows">
      Use the same two pointers when the window size is not fixed. Expand with the right pointer; while the window
      violates the constraint, advance the left pointer. Each pointer moves at most n times, so the total work
      stays O(n).
    </Callout>
  ),
  mistakes: [
    'Recomputing the whole window sum on every slide.',
    'Using the wrong leaving index (it is start - 1, not start).',
    'Forgetting the first window when initializing the best value.',
    'Allowing the window size to exceed the array length.',
  ],
  takeaways: [
    'Sliding windows reuse overlapping work.',
    'A fixed-size slide is one subtraction and one addition.',
    'Two pointers make variable-size windows linear as well.',
  ],
};

export const prefixSumLesson: AlgorithmLessonData = {
  objectives: [
    'Build a prefix-sum array in one pass.',
    'Answer any range sum with a single subtraction.',
    'Explain the off-by-one layout prefix[0] = 0.',
    'Recognize problems that need repeated range-sum queries.',
  ],
  concept: (
    <>
      <p>
        A <strong>prefix sum</strong> array stores cumulative totals: <span className="font-mono">prefix[i]</span> is
        the sum of the first i elements of A. Building it takes one pass.
      </p>
      <p>
        Once built, the sum of an inclusive range from left to right is
        <span className="font-mono"> prefix[right + 1] - prefix[left]</span>. Each query is O(1), no matter how long
        the range is.
      </p>
    </>
  ),
  intuition: (
    <>
      <p>
        Think of a bank statement that shows the running balance after every transaction. To find the total spent
        between two dates, you do not add every transaction again — you subtract the balance before the range from
        the balance after it.
      </p>
      <p>
        Prefix sums are that running balance for an array. The extra leading zero makes the subtraction clean: an
        empty prefix has sum 0.
      </p>
    </>
  ),
  steps: [
    { title: 'Allocate n + 1 slots', detail: 'prefix[0] = 0; the remaining slots hold cumulative sums.' },
    { title: 'Scan once', detail: 'For each value A[i], set prefix[i + 1] = prefix[i] + A[i].' },
    { title: 'Store the result', detail: 'The last prefix value is the sum of the whole array.' },
    { title: 'Query', detail: 'For range [left, right], return prefix[right + 1] - prefix[left].' },
    { title: 'Reuse', detail: 'Answer as many queries as needed without rescanning the array.' },
  ],
  visual: (
    <VizPlayer
      title="Prefix Sum Visualizer"
      description="Each step adds one value to the running prefix. The auxiliary strip shows the complete prefix array at every step."
      buildSteps={(array, target) => buildPatternSteps('prefix-sum', array, target)}
      initialArray={[3, 1, 4, 1, 5, 9]}
      initialTarget={6}
      targetLabel="Range end"
      showTarget
      accent="blue"
      note="The range is [0, end - 1]; the visualizer clamps the end to the array length."
    />
  ),
  pseudocode: pseudocode.prefixSum,
  code: prefixSumCode,
  codeNote:
    'The n + 1 layout is the standard trick: prefix[0] = 0 means the range formula works even when left is 0.',
  complexity: [
    { operation: 'Build prefix', best: 'O(n)', average: 'O(n)', worst: 'O(n)', space: 'O(n)' },
    { operation: 'Range sum query', best: 'O(1)', average: 'O(1)', worst: 'O(1)', space: 'O(1)' },
    { operation: 'Naive range sum', best: 'O(1)', average: 'O(n)', worst: 'O(n)', space: 'O(1)' },
  ],
  properties: [
    { label: 'Build time', value: 'O(n)', tone: 'green' },
    { label: 'Query time', value: 'O(1)', tone: 'green' },
    { label: 'Space', value: 'O(n)', tone: 'orange' },
    { label: 'Layout', value: 'n + 1 slots', tone: 'blue' },
  ],
  advantages: ['Turns repeated range-sum queries into constant-time operations.', 'Simple one-pass construction.', 'Extends to 2D prefix sums for matrix queries.'],
  limitations: ['Uses O(n) extra space.', 'Updating an element invalidates later prefixes unless a Fenwick tree or segment tree is used.', 'Not needed when only one query is asked.'],
  mistakes: [
    'Building prefix with n slots instead of n + 1 and mishandling the left index.',
    'Using prefix[right] - prefix[left] instead of prefix[right + 1] - prefix[left].',
    'Mixing inclusive and exclusive range conventions.',
    'Forgetting that point updates require rebuilding.',
  ],
  takeaways: [
    'Prefix sums precompute cumulative totals once.',
    'A range sum becomes one subtraction.',
    'The leading 0 removes special cases at the left edge.',
  ],
};

export const frequencyCountingLesson: AlgorithmLessonData = {
  objectives: [
    'Count occurrences of each value in one pass.',
    'Choose between a frequency array and a hash map.',
    'Use frequencies to find duplicates or the mode.',
    'Reason about the O(n + k) trade-off.',
  ],
  concept: (
    <>
      <p>
        <strong>Frequency counting</strong> records how many times each value appears. A hash map works for any
        values; a plain array works when the values are small non-negative integers and the range is known.
      </p>
      <p>
        Counting is a building block for many array problems: duplicates, the majority element, anagrams, and
        histogram-based logic all begin with frequencies.
      </p>
    </>
  ),
  intuition: (
    <>
      <p>
        Picture tally marks on a whiteboard. Each time a value appears, you add one mark under that value. At the
        end, the marks tell you which value appears most, which values are unique, and whether any value repeats.
      </p>
      <p>
        A hash map is like giving every distinct value its own row without needing to know the possible values in
        advance. A frequency array is faster but needs a bounded index range.
      </p>
    </>
  ),
  steps: [
    { title: 'Create a counter', detail: 'Use an empty map (or a zero-filled array for a small known range).' },
    { title: 'Scan the array', detail: 'Read one value at a time.' },
    { title: 'Increment', detail: 'Increase the counter for that value by one.' },
    { title: 'Finish', detail: 'After the scan, each entry holds the total frequency.' },
    { title: 'Interpret', detail: 'Scan the counters to find the maximum, duplicates, or missing values.' },
  ],
  visual: (
    <VizPlayer
      title="Frequency Counting Visualizer"
      description="Each step reads one value and updates its counter. The auxiliary rows show every distinct value and its current count."
      buildSteps={(array) => buildPatternSteps('frequency', array, 0)}
      initialArray={[4, 2, 4, 7, 2, 4, 9]}
      accent="orange"
      note="The most frequent value is highlighted at the end."
    />
  ),
  pseudocode: pseudocode.frequency,
  code: frequencyCode,
  codeNote:
    'A hash map has average O(1) lookup but more overhead. A frequency array is faster but requires a small, known integer range.',
  complexity: [
    { operation: 'Hash map (all cases)', best: 'O(n)', average: 'O(n)', worst: 'O(n)', space: 'O(u)' },
    { operation: 'Frequency array (range k)', best: 'O(n + k)', average: 'O(n + k)', worst: 'O(n + k)', space: 'O(k)' },
  ],
  properties: [
    { label: 'Time', value: 'O(n)', tone: 'green' },
    { label: 'Space', value: 'O(u) distinct values', tone: 'orange' },
    { label: 'Structure', value: 'Map or counter array', tone: 'blue' },
    { label: 'Order preserved', value: 'No', tone: 'slate' },
  ],
  advantages: ['Solves duplicates, mode and majority problems in one pass.', 'Easy to combine with prefix sums for counting queries.', 'The array form has very low constant overhead.'],
  limitations: ['Uses extra memory proportional to distinct values or range.', 'Hash maps have worst-case collision behaviour in theory.', 'Frequency alone loses position information.'],
  mistakes: [
    'Using a frequency array when values are negative or huge.',
    'Initializing counts to 1 instead of 0.',
    'Comparing keys with == in languages where object identity matters.',
    'Forgetting that the mode can be tied between two values.',
  ],
  takeaways: [
    'Frequency counting is the go-to first pass for duplicate and mode problems.',
    'Choose a map for unbounded keys, an array for a small range.',
    'Once counts exist, many array questions become simple scans over the counters.',
  ],
};

export const kadaneLesson: AlgorithmLessonData = {
  objectives: [
    'Explain Kadane’s extend-or-restart decision.',
    'Track the current subarray and the best subarray.',
    'Handle arrays that contain only negative values.',
    'Recognize the O(n) improvement over checking every subarray.',
  ],
  concept: (
    <>
      <p>
        <strong>Kadane’s algorithm</strong> finds the contiguous subarray with the largest sum in one pass. At each
        element it decides whether to extend the current subarray or restart from the current element.
      </p>
      <p>
        The current sum is discarded whenever restarting produces a larger value. The best sum seen so far is
        recorded separately, so a strong early run is not lost when a later run starts over.
      </p>
    </>
  ),
  intuition: (
    <>
      <p>
        Think of a road trip with gains and losses. If the fuel gauge is negative before the next stop, it is better
        to start a new trip at that stop than to carry the debt forward. If the running total is still positive,
        continue.
      </p>
      <p>
        The algorithm only needs two numbers: the best sum ending at the current position, and the best sum seen
        anywhere so far.
      </p>
    </>
  ),
  steps: [
    { title: 'Initialize', detail: 'Set current = best = A[0].' },
    { title: 'Visit the next value', detail: 'Compare A[i] with current + A[i].' },
    { title: 'Extend', detail: 'If adding is larger, keep the running subarray alive.' },
    { title: 'Restart', detail: 'If A[i] alone is larger, start a new subarray at i.' },
    { title: 'Update the best', detail: 'If current exceeds best, record it and its boundaries.' },
    { title: 'Finish', detail: 'After the last element, best is the maximum subarray sum.' },
  ],
  visual: (
    <VizPlayer
      title="Kadane's Algorithm Visualizer"
      description="The window shows the current candidate subarray. Stats show the running sum and the best sum found so far."
      buildSteps={(array) => buildPatternSteps('kadane', array, 0)}
      initialArray={[-2, 1, -3, 4, -1, 2, 1, -5, 4]}
      accent="green"
      note="The final maximum is 6, produced by the subarray [4, -1, 2, 1]."
    />
  ),
  pseudocode: pseudocode.kadane,
  code: kadaneCode,
  codeNote:
    'Initializing with A[0] instead of 0 is essential: an all-negative array has a valid answer (the least negative value), not an empty subarray.',
  complexity: [
    { operation: 'One pass', best: 'O(n)', average: 'O(n)', worst: 'O(n)', space: 'O(1)' },
    { operation: 'Brute force comparison', best: 'O(n²)', average: 'O(n³)', worst: 'O(n³)', space: 'O(1)' },
  ],
  properties: [
    { label: 'Time', value: 'O(n)', tone: 'green' },
    { label: 'Space', value: 'O(1)', tone: 'green' },
    { label: 'Subarray', value: 'Contiguous', tone: 'blue' },
    { label: 'Handles negatives', value: 'Yes', tone: 'orange' },
  ],
  advantages: ['Linear time and constant space.', 'Handles all-negative arrays correctly when initialized properly.', 'The running-sum idea extends to other maximum-subarray variants.'],
  limitations: ['Returns the sum, not the subarray, unless boundaries are tracked.', 'Only works for contiguous subarrays.', 'Does not directly handle a fixed-length subarray constraint.'],
  extra: (
    <Callout tone="orange" title="Common trap: starting at zero">
      If current and best start at 0, an all-negative array incorrectly returns 0 (the empty subarray). Start both at
      A[0] so the algorithm always selects at least one element.
    </Callout>
  ),
  mistakes: [
    'Starting the sums at 0 and returning 0 for an all-negative array.',
    'Comparing current with a stale best before updating current.',
    'Forgetting to handle an empty array explicitly.',
    'Mixing up the maximum-sum-ending-here value with the global maximum.',
  ],
  takeaways: [
    'Kadane’s algorithm keeps the best sum ending at the current index.',
    'Restarting is better when the previous run has become a burden.',
    'Initializing from the first element handles negative-only input correctly.',
  ],
};
