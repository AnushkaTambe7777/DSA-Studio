import VizPlayer from '../../../components/viz/VizPlayer';
import { buildSortSteps } from '../../../lib/viz/sorting';
import type { AlgorithmLessonData } from '../algorithmLesson';
import {
  bucketSortCode,
  countingSortCode,
  heapSortCode,
  radixSortCode,
  shellSortCode,
} from '../code';
import { pseudocode } from '../pseudocode';

export const heapSortLesson: AlgorithmLessonData = {
  objectives: [
    'Describe the max-heap property and its array representation.',
    'Trace build-heap and the swap-extract-heapify loop.',
    'Explain why heap sort is O(n log n) in every case.',
    'Identify the parent and child index formulas for a 0-based heap.',
  ],
  concept: (
    <>
      <p>
        <strong>Heap sort</strong> treats the array as a complete binary tree. In a <strong>max-heap</strong>, every
        parent is greater than or equal to its children, so the largest value is always at index 0.
      </p>
      <p>
        The algorithm first builds a max-heap. Then it repeatedly swaps the root (the maximum) with the last value of
        the heap, shrinks the heap by one, and restores the heap property with <em>heapify</em>. The sorted region grows
        from the right.
      </p>
    </>
  ),
  intuition: (
    <>
      <p>
        Think of a knockout tournament: the overall winner is at the top of the bracket. Heap sort removes that
        winner, places it at the end of the array, and then reruns the tournament among the remaining players to find
        the next winner.
      </p>
      <p>
        In array form, the children of index i are 2i + 1 and 2i + 2, and the parent is (i - 1) / 2. No pointers are
        needed, which is why the heap fits directly inside the array.
      </p>
    </>
  ),
  steps: [
    { title: 'Build the max-heap', detail: 'Heapify every internal node from n/2 - 1 down to 0.' },
    { title: 'Move the maximum', detail: 'Swap A[0] with the last element of the current heap.' },
    { title: 'Shrink the heap', detail: 'The last position is now sorted and excluded from future heap operations.' },
    { title: 'Restore the heap', detail: 'Heapify from the root to bring the next largest value to the top.' },
    { title: 'Repeat', detail: 'Continue until the heap holds only one element.' },
  ],
  visual: (
    <VizPlayer
      title="Heap Sort Visualizer"
      description="Blue compares a parent with a child. Orange shows a heap swap. Green marks the sorted tail that has left the heap."
      buildSteps={(array) => buildSortSteps('heap', array)}
      initialArray={[12, 11, 13, 5, 6, 7]}
      accent="blue"
      note="After build-heap, index 0 always holds the largest remaining value."
    />
  ),
  pseudocode: pseudocode.heapSort,
  code: heapSortCode,
  codeNote:
    'These examples use 0-based indexing: left child = 2i + 1, right child = 2i + 2. In 1-based indexing the formulas would be 2i and 2i + 1.',
  complexity: [
    { operation: 'Build heap', best: 'O(n)', average: 'O(n)', worst: 'O(n)', space: 'O(1)' },
    { operation: 'Extract all elements', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)' },
    { operation: 'Total', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)' },
  ],
  properties: [
    { label: 'Stable', value: 'No', tone: 'orange' },
    { label: 'In-place', value: 'Yes', tone: 'green' },
    { label: 'Time', value: 'Always O(n log n)', tone: 'green' },
    { label: 'Structure', value: 'Complete binary heap', tone: 'blue' },
  ],
  advantages: ['Guaranteed O(n log n) worst case.', 'In-place with O(1) extra space.', 'No recursion is required for the extraction loop.'],
  limitations: ['Not stable.', 'Poor cache locality compared with quicksort.', 'Heapify recursion or loops add overhead.'],
  mistakes: [
    'Using 1-based child formulas on a 0-based array.',
    'Heapifying only the left child and ignoring the right child.',
    'Continuing to heapify after the heap size has been reduced.',
    'Forgetting to reduce the heap size after moving the maximum.',
  ],
  takeaways: [
    'Heap sort builds a max-heap, then repeatedly extracts the maximum.',
    'Heapify is O(log n); doing it n times gives O(n log n).',
    'It is the reliable in-place alternative when worst-case guarantees matter.',
  ],
};

export const shellSortLesson: AlgorithmLessonData = {
  objectives: [
    'Explain how shell sort generalizes insertion sort with gaps.',
    'Trace a gap sequence and the gap-insertion process.',
    'Explain why shrinking the gap helps.',
    'Discuss how the gap sequence affects complexity.',
  ],
  concept: (
    <>
      <p>
        <strong>Shell sort</strong> is an in-place comparison sort that compares elements that are far apart. It runs
        insertion sort on subsequences defined by a gap, then repeatedly reduces the gap until it is 1.
      </p>
      <p>
        With gap 1, the final pass is an ordinary insertion sort. By then the array is almost sorted, so the final
        insertion sort is fast.
      </p>
    </>
  ),
  intuition: (
    <>
      <p>
        Insertion sort is slow when an element must travel a long distance one slot at a time. Shell sort lets an
        element take large jumps early, moving close to its final position quickly. Later passes make smaller
        corrections.
      </p>
      <p>
        The gap sequence used here is n/2, n/4, n/8, …, 1. Many other sequences exist, and the choice affects the
        practical performance.
      </p>
    </>
  ),
  steps: [
    { title: 'Choose a starting gap', detail: 'Begin with gap = floor(n / 2).' },
    { title: 'Gap insertion', detail: 'For each index from gap to n - 1, compare with the element gap slots earlier.' },
    { title: 'Shift within the chain', detail: 'Move larger values forward by gap slots to open a place for the key.' },
    { title: 'Insert the key', detail: 'Place the key at the gap-separated position where it belongs.' },
    { title: 'Shrink the gap', detail: 'Halve the gap and repeat until gap becomes 0.' },
    { title: 'Final pass', detail: 'The gap = 1 pass is insertion sort on a nearly sorted array.' },
  ],
  visual: (
    <VizPlayer
      title="Shell Sort Visualizer"
      description="Each pass changes the gap. Blue marks the compared element, orange is the key, and swap-colored cells are shifting."
      buildSteps={(array) => buildSortSteps('shell', array)}
      initialArray={[12, 34, 54, 2, 3]}
      accent="green"
      note="Change the input to a larger array to see multiple gap passes."
    />
  ),
  pseudocode: pseudocode.shellSort,
  code: shellSortCode,
  codeNote:
    'The gap sequence n/2, n/4, …, 1 is easy to implement but not optimal. Knuth’s sequence (1, 4, 13, 40, …) often performs better.',
  complexity: [
    { operation: 'Best case', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)' },
    { operation: 'Average (this gap sequence)', best: '—', average: '≈O(n^1.25)', worst: 'O(n^1.5)', space: 'O(1)' },
    { operation: 'Worst case', best: '—', average: '—', worst: 'O(n²)', space: 'O(1)' },
  ],
  properties: [
    { label: 'Stable', value: 'No', tone: 'orange' },
    { label: 'In-place', value: 'Yes', tone: 'green' },
    { label: 'Adaptive', value: 'Yes', tone: 'green' },
    { label: 'Depends on', value: 'Gap sequence', tone: 'blue' },
  ],
  advantages: ['Much faster than insertion sort on medium-sized arrays.', 'In-place with O(1) extra memory.', 'No worst-case O(n log n) guarantee, but simple and practical.'],
  limitations: ['Not stable.', 'Complexity depends heavily on the gap sequence.', 'Rarely the best choice for very large arrays.'],
  mistakes: [
    'Forgetting the gap in the inner comparison (comparing adjacent elements instead).',
    'Shrinking the gap incorrectly, which can skip the final gap = 1 pass.',
    'Using position > 0 instead of position >= gap as the loop guard.',
  ],
  takeaways: [
    'Shell sort is insertion sort with progressively smaller gaps.',
    'The final gap must be 1 to guarantee a fully sorted array.',
    'Bigger early jumps reduce the work of later passes.',
  ],
};

export const countingSortLesson: AlgorithmLessonData = {
  objectives: [
    'Explain how counting sort avoids comparison-based sorting.',
    'Use value counters to reconstruct a sorted array.',
    'Identify the role of the value range k.',
    'Explain when counting sort is a poor choice.',
  ],
  concept: (
    <>
      <p>
        <strong>Counting sort</strong> does not compare elements with each other. It counts how many times each value
        occurs, then writes the values back in order using those counts.
      </p>
      <p>
        To handle negative values, it shifts indices by the minimum value, so the counter for value v lives at index
        v - min. The running time depends on n and the size of the value range k.
      </p>
    </>
  ),
  intuition: (
    <>
      <p>
        Imagine sorting a bag of numbered tokens by placing them into labeled bins, one bin per number. Then you walk
        past the bins in order and collect the tokens. The order is already sorted because the bins themselves are in
        numerical order.
      </p>
      <p>
        No comparisons are needed. However, if the numbers range from 1 to 1,000,000 but you only have ten tokens, you
        would need a million bins — far more work than simply comparing ten items.
      </p>
    </>
  ),
  steps: [
    { title: 'Find the range', detail: 'Compute the minimum and maximum values.' },
    { title: 'Create counters', detail: 'Allocate one counter for every value in [min, max].' },
    { title: 'Count occurrences', detail: 'For each value, increment counts[value - min].' },
    { title: 'Reconstruct', detail: 'Walk the counters from smallest to largest.' },
    { title: 'Emit copies', detail: 'Write each value count times into the output array.' },
    { title: 'Finish', detail: 'The output is sorted after the last counter is processed.' },
  ],
  visual: (
    <VizPlayer
      title="Counting Sort Visualizer"
      description="The auxiliary strip shows the counters for each value. Watch counters increase, then drain as the sorted output is written."
      buildSteps={(array) => buildSortSteps('counting', array)}
      initialArray={[4, 2, 2, 8, 3, 3, 1]}
      accent="orange"
      note="The auxiliary counters make the value range visible."
    />
  ),
  pseudocode: pseudocode.countingSort,
  code: countingSortCode,
  codeNote:
    'The versions shown expand counters directly. A cumulative-count version writes elements from right to left to preserve stability when additional data is attached to each key.',
  complexity: [
    { operation: 'All cases', best: 'O(n + k)', average: 'O(n + k)', worst: 'O(n + k)', space: 'O(n + k)' },
    { operation: 'k = value range', best: '—', average: '—', worst: '—', space: '—' },
  ],
  properties: [
    { label: 'Stable', value: 'Yes, with cumulative placement', tone: 'green' },
    { label: 'In-place', value: 'No', tone: 'orange' },
    { label: 'Comparison-free', value: 'Yes', tone: 'blue' },
    { label: 'Good for', value: 'Small integer ranges', tone: 'green' },
  ],
  advantages: ['Linear time when k is O(n).', 'Conceptually simple for integer keys.', 'Can be stable with cumulative counts.'],
  limitations: ['Needs memory proportional to the value range.', 'Impractical for very large ranges or non-integer keys.', 'Not in-place.'],
  mistakes: [
    'Forgetting the minimum offset when the array contains negative values.',
    'Allocating counters of size max + 1 instead of max - min + 1.',
    'Using counting sort on floating-point or string keys.',
    'Assuming O(n) without considering the hidden O(k) cost.',
  ],
  takeaways: [
    'Counting sort trades comparisons for counters over the value range.',
    'Time is O(n + k); a huge range destroys the advantage.',
    'Prefix sums are required for stability with attached data.',
  ],
};

export const radixSortLesson: AlgorithmLessonData = {
  objectives: [
    'Explain LSD radix sort and one stable digit pass.',
    'Trace the digit buckets and reconstruction order.',
    'Explain why each pass must be stable.',
    'State the complexity in terms of digits and base.',
  ],
  concept: (
    <>
      <p>
        <strong>Radix sort</strong> sorts numbers digit by digit, starting from the least significant digit (LSD).
        Each pass is a stable counting sort on one decimal digit. After processing all digits, the array is sorted.
      </p>
      <p>
        Stability is essential: a later, more significant digit must not disturb the order established by earlier
        digits. Because each pass preserves previous work, the algorithm works from the least significant digit to
        the most significant one.
      </p>
    </>
  ),
  intuition: (
    <>
      <p>
        Picture sorting mail by postal code. You first group letters by the last digit, then by the tens digit, then
        by the hundreds digit. Each regrouping preserves the relative order from the previous regrouping, so after
        the most significant digit the mail is fully ordered.
      </p>
      <p>
        Radix sort is not comparison-based, so it can beat the O(n log n) comparison lower bound for fixed-width
        integer keys.
      </p>
    </>
  ),
  steps: [
    { title: 'Choose a digit place', detail: 'Start with the ones place (place = 1).' },
    { title: 'Count digits', detail: 'Count how many values have each digit 0–9 at the current place.' },
    { title: 'Order by digit', detail: 'Stable-place the values into 10 buckets by digit.' },
    { title: 'Flatten', detail: 'Collect bucket 0 through bucket 9 back into the array.' },
    { title: 'Advance the place', detail: 'Multiply the place by 10 and repeat while digits remain.' },
    { title: 'Stop', detail: 'When the highest value has no more digits, the array is sorted.' },
  ],
  visual: (
    <VizPlayer
      title="Radix Sort Visualizer"
      description="The auxiliary strip shows digit counts or the stable result of the current place. Each pass preserves the previous ordering."
      buildSteps={(array) => buildSortSteps('radix', array)}
      initialArray={[170, 45, 75, 90, 802, 24, 2, 66]}
      accent="green"
      note="The visualizer offsets negative values internally so the digit logic stays valid; the displayed values are unchanged."
    />
  ),
  pseudocode: pseudocode.radixSort,
  code: radixSortCode,
  codeNote:
    'These straightforward implementations assume non-negative integers. For negative values, offset the array by its minimum before sorting, then add the offset back.',
  complexity: [
    { operation: 'All cases (d digits, base 10)', best: 'O(d · (n + 10))', average: 'O(d · (n + 10))', worst: 'O(d · (n + 10))', space: 'O(n + 10)' },
    { operation: 'Fixed-width integers', best: '≈O(n)', average: '≈O(n)', worst: '≈O(n)', space: 'O(n)' },
  ],
  properties: [
    { label: 'Stable', value: 'Yes (stable digit passes)', tone: 'green' },
    { label: 'In-place', value: 'No', tone: 'orange' },
    { label: 'Comparison-free', value: 'Yes', tone: 'blue' },
    { label: 'Keys', value: 'Integers / fixed-width', tone: 'slate' },
  ],
  advantages: ['Linear-ish time for fixed-width integer keys.', 'Stable when each digit pass is stable.', 'No comparisons between keys.'],
  limitations: ['Needs extra memory for output buckets.', 'Requires fixed-width keys.', 'Negative numbers and floating-point values need special handling.'],
  mistakes: [
    'Sorting from the most significant digit first without enough care, which breaks the result.',
    'Using an unstable digit pass, which destroys earlier ordering.',
    'Testing the place with place <= max instead of max / place > 0.',
    'Forgetting to offset negative values.',
  ],
  takeaways: [
    'Radix sort performs one stable counting pass per digit.',
    'Least-significant-digit first is required.',
    'Complexity is O(d(n + b)) for d digits in base b.',
  ],
};

export const bucketSortLesson: AlgorithmLessonData = {
  objectives: [
    'Explain the scatter-sort-gather phases of bucket sort.',
    'Relate bucket width to the value distribution.',
    'Explain why bucket sort is fast for uniform data.',
    'Identify the worst case when all values share a bucket.',
  ],
  concept: (
    <>
      <p>
        <strong>Bucket sort</strong> distributes values into a fixed number of buckets based on their value range. It
        sorts each bucket individually, then concatenates the buckets in order. The result is a fully sorted array.
      </p>
      <p>
        The method works best when values are roughly uniformly distributed, so each bucket receives a similar
        number of elements. If all values land in one bucket, the algorithm degrades to whatever sorting method is
        used inside that bucket.
      </p>
    </>
  ),
  intuition: (
    <>
      <p>
        Imagine sorting 1000 test scores between 0 and 100 into ten trays: 0–9, 10–19, …, 90–100. Most trays hold
        about 100 papers. Sort each tray, then stack the trays in order. Because the trays are already in range
        order, the final stack is sorted.
      </p>
      <p>
        The width of each range is the total span divided by the number of buckets. Choosing about √n buckets is a
        common practical choice.
      </p>
    </>
  ),
  steps: [
    { title: 'Find the range', detail: 'Compute the minimum and maximum values.' },
    { title: 'Create buckets', detail: 'Allocate k buckets and compute the width of each value range.' },
    { title: 'Scatter', detail: 'Place each value into the bucket that contains its value range.' },
    { title: 'Sort each bucket', detail: 'Sort every non-empty bucket independently.' },
    { title: 'Gather', detail: 'Concatenate bucket 0, bucket 1, …, bucket k-1 into the output.' },
    { title: 'Finish', detail: 'The concatenated array is sorted.' },
  ],
  visual: (
    <VizPlayer
      title="Bucket Sort Visualizer"
      description="The auxiliary rows are the buckets. Watch values scatter, each bucket get sorted, and the final concatenation fill the array."
      buildSteps={(array) => buildSortSteps('bucket', array)}
      initialArray={[42, 15, 7, 23, 9, 31]}
      accent="orange"
      note="Try a clustered input to see how uneven buckets slow the algorithm down."
    />
  ),
  pseudocode: pseudocode.bucketSort,
  code: bucketSortCode,
  codeNote:
    'Python’s sorted() and Java’s Collections.sort() are stable, while C++ std::sort is not. Bucket sort is stable only if the inner sort and the concatenation order preserve equal-key order.',
  complexity: [
    { operation: 'Average (uniform distribution)', best: 'O(n + k)', average: 'O(n + k)', worst: 'O(n + k)', space: 'O(n + k)' },
    { operation: 'Worst case (one bucket)', best: '—', average: '—', worst: 'O(n²)', space: 'O(n + k)' },
    { operation: 'Using O(n log n) inner sort', best: '—', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(n + k)' },
  ],
  properties: [
    { label: 'Stable', value: 'Depends on inner sort', tone: 'orange' },
    { label: 'In-place', value: 'No', tone: 'orange' },
    { label: 'Best for', value: 'Uniformly distributed values', tone: 'green' },
    { label: 'Bucket count', value: 'Often ⌈√n⌉', tone: 'blue' },
  ],
  advantages: ['Very fast when values are uniformly distributed.', 'Easy to parallelize because buckets are independent.', 'Works with floating-point values when buckets are defined by ranges.'],
  limitations: ['Performance depends heavily on the distribution.', 'Needs extra memory for buckets.', 'Worst case can be O(n²) or O(n log n) depending on the inner sort.'],
  mistakes: [
    'Using a zero or negative bucket width.',
    'Forgetting to clamp the bucket index to k - 1 for the maximum value.',
    'Assuming bucket sort is always linear, even for clustered data.',
    'Concatenating buckets in the wrong order.',
  ],
  takeaways: [
    'Bucket sort scatters by value range, sorts locally, then gathers.',
    'Uniform data gives near-linear performance.',
    'Skewed data can collapse all values into one bucket and ruin the speed.',
  ],
};
