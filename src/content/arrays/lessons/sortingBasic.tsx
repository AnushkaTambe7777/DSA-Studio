import VizPlayer from '../../../components/viz/VizPlayer';
import { Callout } from '../../../components/lesson/LessonUI';
import { buildSortSteps } from '../../../lib/viz/sorting';
import type { AlgorithmLessonData } from '../algorithmLesson';
import {
  bubbleSortCode,
  insertionSortCode,
  mergeSortCode,
  quickSortCode,
  selectionSortCode,
} from '../code';
import { pseudocode } from '../pseudocode';

export const bubbleSortLesson: AlgorithmLessonData = {
  objectives: [
    'Trace adjacent comparisons and swaps in bubble sort.',
    'Explain why the largest remaining value bubbles to the right.',
    'Use the early-exit optimization when a pass makes no swaps.',
    'State the best, average and worst-case complexity.',
  ],
  concept: (
    <>
      <p>
        <strong>Bubble sort</strong> repeatedly walks through the array and compares each pair of adjacent values.
        If the left value is larger, the two are swapped. After one full pass, the largest value has moved to the
        end. The next pass pushes the second-largest value into the second-last position, and so on.
      </p>
      <p>
        Each pass therefore shrinks the unsorted region by one. If a pass makes no swaps, the array is already
        sorted and the algorithm can stop early.
      </p>
    </>
  ),
  intuition: (
    <>
      <p>
        Imagine bubbles rising through water: larger bubbles overtake smaller ones and end up at the top. In bubble
        sort, large values “bubble” toward the right end of the array.
      </p>
      <p>
        A useful way to audit a pass: after processing indices 0–4 once, the maximum of those five values is
        guaranteed to sit at index 5. That guarantee is what makes the next pass shorter.
      </p>
    </>
  ),
  steps: [
    { title: 'Outer pass', detail: 'Repeat at most n - 1 times; each pass fixes one more position at the end.' },
    { title: 'Compare neighbors', detail: 'Compare A[j] and A[j + 1] from the left side of the unsorted region.' },
    { title: 'Swap if out of order', detail: 'If A[j] > A[j + 1], exchange the two values.' },
    { title: 'Mark progress', detail: 'Record whether any swap happened during the pass.' },
    { title: 'Early exit', detail: 'If no swap happened, stop: the array is already sorted.' },
    { title: 'Shrink the range', detail: 'The rightmost unsorted position is now sorted; do not touch it again.' },
  ],
  visual: (
    <VizPlayer
      title="Bubble Sort Visualizer"
      description="Blue cells are being compared, orange cells were just swapped, and green cells are locked in their final position."
      buildSteps={(array) => buildSortSteps('bubble', array)}
      initialArray={[5, 1, 4, 2, 8]}
      accent="blue"
      note="Watch how the sorted green region grows from the right after each pass."
    />
  ),
  pseudocode: pseudocode.bubbleSort,
  code: bubbleSortCode,
  codeNote:
    'The swapped flag is an important optimization: it turns the best case (already sorted) into O(n) time. Without it, bubble sort is always O(n²).',
  complexity: [
    { operation: 'Best case (sorted input)', best: 'O(n)', average: 'O(n)', worst: 'O(n)', space: 'O(1)' },
    { operation: 'Average case', best: '—', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    { operation: 'Worst case (reverse sorted)', best: '—', average: '—', worst: 'O(n²)', space: 'O(1)' },
  ],
  properties: [
    { label: 'Stable', value: 'Yes', tone: 'green' },
    { label: 'In-place', value: 'Yes', tone: 'green' },
    { label: 'Adaptive', value: 'Yes (with early exit)', tone: 'blue' },
    { label: 'Swaps', value: 'O(n²) worst case', tone: 'orange' },
  ],
  advantages: ['Very easy to understand and teach.', 'Detects an already sorted array in O(n) with the flag optimization.', 'Stable and in-place.'],
  limitations: ['Too slow for large arrays.', 'Performs many swaps compared with selection sort.', 'Rarely used in production.'],
  mistakes: [
    'Forgetting to shrink the inner loop, wasting comparisons on the already sorted tail.',
    'Using >= during the comparison, which breaks stability for equal values.',
    'Repeating all n - 1 passes even after the array is sorted.',
  ],
  takeaways: [
    'Bubble sort repeatedly fixes the largest remaining value at the right edge.',
    'Stability requires swapping only when the left value is strictly greater.',
    'The best case is O(n) only because of the early-exit optimization.',
  ],
};

export const selectionSortLesson: AlgorithmLessonData = {
  objectives: [
    'Explain the “select the minimum, then swap” strategy.',
    'Contrast the number of comparisons with the number of swaps.',
    'Explain why standard selection sort is not stable.',
    'Trace the boundary between the sorted prefix and unsorted suffix.',
  ],
  concept: (
    <>
      <p>
        <strong>Selection sort</strong> divides the array into a sorted prefix and an unsorted suffix. On each pass
        it scans the unsorted suffix to find the smallest value, then swaps that value into the first position of the
        suffix.
      </p>
      <p>
        The sorted prefix grows by exactly one element per pass. Unlike bubble sort, a value is placed in its final
        position only once, so selection sort performs at most n - 1 swaps.
      </p>
    </>
  ),
  intuition: (
    <>
      <p>
        Think of picking a team one position at a time. For the first position you scan every candidate and choose
        the strongest. For the second position you scan the remaining candidates and choose the strongest of those,
        and so on.
      </p>
      <p>
        You always scan the whole remaining group, even if the best candidate happens to be first. That is why the
        comparison count is fixed at n(n - 1)/2 regardless of the input order.
      </p>
    </>
  ),
  steps: [
    { title: 'Start the sorted prefix', detail: 'The prefix is empty; the unsorted suffix is the whole array.' },
    { title: 'Assume the first candidate', detail: 'Set minIndex to the first index of the unsorted suffix.' },
    { title: 'Scan the suffix', detail: 'Compare every later value with A[minIndex] and record a new minimum if smaller.' },
    { title: 'Swap into place', detail: 'Swap A[start] with A[minIndex] if they differ.' },
    { title: 'Grow the prefix', detail: 'The chosen minimum is now final; move the boundary one step right.' },
    { title: 'Repeat', detail: 'Continue until only one element remains in the suffix.' },
  ],
  visual: (
    <VizPlayer
      title="Selection Sort Visualizer"
      description="The green minimum candidate is updated as the scan finds smaller values. The orange cells show the final swap."
      buildSteps={(array) => buildSortSteps('selection', array)}
      initialArray={[64, 25, 12, 22, 11]}
      accent="green"
      note="Notice that the number of comparisons stays the same no matter how sorted the input is."
    />
  ),
  pseudocode: pseudocode.selectionSort,
  code: selectionSortCode,
  codeNote:
    'Selection sort performs O(n²) comparisons but only O(n) swaps, which can matter when writes are expensive.',
  complexity: [
    { operation: 'Comparisons (all cases)', best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    { operation: 'Swaps', best: 'O(1)', average: 'O(n)', worst: 'O(n)', space: 'O(1)' },
  ],
  properties: [
    { label: 'Stable', value: 'No', tone: 'orange' },
    { label: 'In-place', value: 'Yes', tone: 'green' },
    { label: 'Adaptive', value: 'No', tone: 'orange' },
    { label: 'Swaps', value: 'O(n)', tone: 'green' },
  ],
  advantages: ['Minimizes the number of writes/swaps.', 'Simple and predictable.', 'Works in-place with O(1) extra memory.'],
  limitations: ['Always O(n²) comparisons, even on sorted input.', 'Not stable because the swap can move equal values past each other.', 'Slow for large arrays.'],
  mistakes: [
    'Starting the inner scan at start instead of start + 1.',
    'Swapping even when minIndex === start (a wasted write).',
    'Assuming selection sort is stable — the long-distance swap breaks stability.',
  ],
  takeaways: [
    'Selection sort chooses the minimum of the unsorted suffix each pass.',
    'Comparisons are O(n²) but swaps are only O(n).',
    'It is not adaptive and not stable in its standard form.',
  ],
};

export const insertionSortLesson: AlgorithmLessonData = {
  objectives: [
    'Explain the sorted-prefix invariant of insertion sort.',
    'Trace the key value and the rightward shifts.',
    'Identify why insertion sort is excellent for nearly sorted data.',
    'Explain stability and the O(n) best case.',
  ],
  concept: (
    <>
      <p>
        <strong>Insertion sort</strong> grows a sorted prefix one element at a time. It takes the next value (the
        <em> key</em>), shifts every larger value in the sorted prefix one slot to the right, and inserts the key into
        the gap that remains.
      </p>
      <p>
        After processing index i, the prefix A[0..i] is sorted. The algorithm is stable because equal values are not
        shifted past each other.
      </p>
    </>
  ),
  intuition: (
    <>
      <p>
        Think of sorting playing cards in your hand. You hold the cards in sorted order and pick up one new card at
        a time. You slide the new card left until it sits between the cards that are smaller and larger than it.
      </p>
      <p>
        If the cards arrive almost sorted, each new card moves only a little, so the work is close to linear. If the
        cards arrive reverse sorted, every new card must travel all the way to the front.
      </p>
    </>
  ),
  steps: [
    { title: 'Start at index 1', detail: 'A single element is trivially sorted, so begin with the second element.' },
    { title: 'Take the key', detail: 'Store A[i] in a temporary variable.' },
    { title: 'Compare leftward', detail: 'Compare the key with the element immediately to its left.' },
    { title: 'Shift', detail: 'Move larger values one slot right to open a gap.' },
    { title: 'Insert', detail: 'Place the key into the gap where all left values are <= key.' },
    { title: 'Extend the prefix', detail: 'The sorted region now covers indices 0..i; continue with i + 1.' },
  ],
  visual: (
    <VizPlayer
      title="Insertion Sort Visualizer"
      description="The orange key is lifted out of the array. Green marks the sorted prefix; blue shows the comparison that decides whether to shift."
      buildSteps={(array) => buildSortSteps('insertion', array)}
      initialArray={[12, 11, 13, 5, 6]}
      accent="orange"
      note="Try a nearly sorted array to see how few shifts are needed."
    />
  ),
  pseudocode: pseudocode.insertionSort,
  code: insertionSortCode,
  codeNote:
    'The key must be saved before shifting because the shift overwrites A[i]. Forgetting to save it loses the value that is being inserted.',
  complexity: [
    { operation: 'Best case (sorted input)', best: 'O(n)', average: 'O(n)', worst: 'O(n)', space: 'O(1)' },
    { operation: 'Average case', best: '—', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    { operation: 'Worst case (reverse sorted)', best: '—', average: '—', worst: 'O(n²)', space: 'O(1)' },
  ],
  properties: [
    { label: 'Stable', value: 'Yes', tone: 'green' },
    { label: 'In-place', value: 'Yes', tone: 'green' },
    { label: 'Adaptive', value: 'Yes', tone: 'green' },
    { label: 'Good for', value: 'Small / nearly sorted arrays', tone: 'blue' },
  ],
  advantages: ['Excellent on nearly sorted data (O(n) best case).', 'Stable and in-place.', 'Simple and fast for small arrays; often used inside hybrid sorts.'],
  limitations: ['O(n²) worst case when values are far out of place.', 'Many shifts on reverse-sorted input.', 'Not ideal for large random arrays.'],
  mistakes: [
    'Overwriting the key before comparing with it.',
    'Using < instead of <= when shifting, which breaks stability.',
    'Forgetting to place the key after the while loop ends.',
  ],
  takeaways: [
    'Insertion sort maintains a sorted prefix and inserts one new key per step.',
    'It is adaptive: nearly sorted input takes linear time.',
    'Stability comes from shifting only strictly larger values.',
  ],
};

export const mergeSortLesson: AlgorithmLessonData = {
  objectives: [
    'Explain the divide-and-conquer structure of merge sort.',
    'Trace how two sorted halves are merged into one sorted range.',
    'Use the auxiliary arrays that hold the left and right halves.',
    'Explain why merge sort guarantees O(n log n) time.',
  ],
  concept: (
    <>
      <p>
        <strong>Merge sort</strong> is a divide-and-conquer algorithm. It splits the array into two halves, sorts
        each half recursively, and then merges the two sorted halves into a single sorted range.
      </p>
      <p>
        The base case is a range of zero or one element, which is already sorted. The merge step is the key: it
        repeatedly takes the smaller front value from the left or right half and writes it into the next position.
      </p>
    </>
  ),
  intuition: (
    <>
      <p>
        Imagine two people each holding a sorted stack of exam papers. To combine the stacks into one sorted stack,
        they compare the top papers and place the smaller one next. Whichever stack is exhausted first is simply
        appended at the end.
      </p>
      <p>
        Merging is linear because each paper is examined once. The recursion creates log n levels, and each level
        merges all n elements, giving O(n log n) work.
      </p>
    </>
  ),
  steps: [
    { title: 'Divide', detail: 'Find the midpoint and split the range into [low..mid] and [mid+1..high].' },
    { title: 'Conquer', detail: 'Recursively merge-sort each half until the range holds at most one element.' },
    { title: 'Copy the halves', detail: 'Copy the left and right ranges into auxiliary arrays.' },
    { title: 'Compare fronts', detail: 'Compare left[i] and right[j], taking the smaller value next.' },
    { title: 'Drain remainders', detail: 'When one side is exhausted, copy the rest of the other side.' },
    { title: 'Return the merged range', detail: 'The range [low..high] is now sorted.' },
  ],
  visual: (
    <VizPlayer
      title="Merge Sort Visualizer"
      description="The auxiliary row shows the current left and right halves. Green cells are the merged portion; the swap-colored cell is the value just written."
      buildSteps={(array) => buildSortSteps('merge', array)}
      initialArray={[38, 27, 43, 3, 9, 82, 10]}
      accent="green"
      note="The array is overwritten during merges, so the visible array is the working result of the recursion."
    />
  ),
  pseudocode: pseudocode.mergeSort,
  code: mergeSortCode,
  codeNote:
    'Python slices create new lists, while the C++ and Java versions copy into explicit temporary arrays. All three perform the same merge logic.',
  complexity: [
    { operation: 'Best case', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)' },
    { operation: 'Average case', best: '—', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)' },
    { operation: 'Worst case', best: '—', average: '—', worst: 'O(n log n)', space: 'O(n)' },
  ],
  properties: [
    { label: 'Stable', value: 'Yes', tone: 'green' },
    { label: 'In-place', value: 'No (O(n) aux)', tone: 'orange' },
    { label: 'Time', value: 'Always O(n log n)', tone: 'green' },
    { label: 'Strategy', value: 'Divide and conquer', tone: 'blue' },
  ],
  advantages: ['Guaranteed O(n log n) in every case, including reverse-sorted input.', 'Stable.', 'Excellent for linked lists and external sorting.'],
  limitations: ['Needs O(n) auxiliary space.', 'More memory traffic than in-place sorts.', 'Overhead may be higher than quicksort for small arrays.'],
  mistakes: [
    'Merging with a non-stable comparison (> instead of <=), which changes the order of equal values.',
    'Forgetting to copy the leftover elements from one half.',
    'Computing the midpoint incorrectly and recursing forever.',
    'Reusing a stale auxiliary array without clearing it.',
  ],
  takeaways: [
    'Merge sort always takes O(n log n) time, regardless of input order.',
    'The merge step is linear and requires extra space.',
    'Choosing the left value on ties preserves stability.',
  ],
};

export const quickSortLesson: AlgorithmLessonData = {
  objectives: [
    'Explain partitioning around a pivot.',
    'Trace the boundary pointer in Lomuto partitioning.',
    'Explain why pivot choice affects the worst case.',
    'Compare in-place quicksort with merge sort.',
  ],
  concept: (
    <>
      <p>
        <strong>Quicksort</strong> picks a pivot, partitions the array so that smaller values are on the left and
        larger values are on the right, then recursively sorts both sides. After partitioning, the pivot is in its
        final position and never moves again.
      </p>
      <p>
        The version used here is <strong>Lomuto partitioning</strong>: the last element is the pivot, and a boundary
        pointer tracks the end of the smaller-values region.
      </p>
    </>
  ),
  intuition: (
    <>
      <p>
        Imagine sorting a line of people by height around one chosen person. Everyone shorter steps to the left of
        the pivot and everyone taller steps to the right. Now the pivot is in the correct spot, and the same process
        can be repeated independently on each side.
      </p>
      <p>
        If the pivot is near the middle of the sorted order, each side is about half the size and the recursion is
        shallow. If the pivot is always the smallest or largest value, one side is empty and the cost becomes
        quadratic.
      </p>
    </>
  ),
  steps: [
    { title: 'Choose a pivot', detail: 'Lomuto uses the last element of the current range as the pivot.' },
    { title: 'Track the boundary', detail: 'Initialize boundary = low; this marks the end of the smaller region.' },
    { title: 'Scan', detail: 'Compare each value A[j] with the pivot.' },
    { title: 'Move smaller values', detail: 'If A[j] < pivot, swap it to the boundary and increment the boundary.' },
    { title: 'Place the pivot', detail: 'Swap A[boundary] with the pivot at the high index.' },
    { title: 'Recurse', detail: 'Sort the left and right partitions independently.' },
  ],
  visual: (
    <VizPlayer
      title="Quick Sort Visualizer"
      description="The orange cell is the pivot. Blue marks the current comparison and the boundary shows where the next smaller value will go."
      buildSteps={(array) => buildSortSteps('quick', array)}
      initialArray={[10, 7, 8, 9, 1, 5]}
      accent="orange"
      note="The pivot becomes green-sorted once partitioning places it in its final position."
    />
  ),
  pseudocode: pseudocode.quickSort,
  code: quickSortCode,
  codeNote:
    'Lomuto partitioning is easy to read but degrades to O(n²) on already sorted input when the last element is always chosen as the pivot. Random or median-of-three pivots avoid this pattern.',
  complexity: [
    { operation: 'Best case (balanced partitions)', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(log n)' },
    { operation: 'Average case', best: '—', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(log n)' },
    { operation: 'Worst case (bad pivots)', best: '—', average: '—', worst: 'O(n²)', space: 'O(n)' },
  ],
  properties: [
    { label: 'Stable', value: 'No', tone: 'orange' },
    { label: 'In-place', value: 'Yes (ignoring recursion)', tone: 'green' },
    { label: 'Average time', value: 'O(n log n)', tone: 'green' },
    { label: 'Worst time', value: 'O(n²)', tone: 'orange' },
  ],
  extra: (
    <Callout tone="orange" title="Pivot strategy matters">
      Choosing the last element is simple, but sorted or reverse-sorted input produces the worst-case recursion.
      Randomizing the pivot or using median-of-three keeps the expected time at O(n log n) for real inputs.
    </Callout>
  ),
  advantages: ['Usually faster than merge sort in practice due to better cache locality.', 'Sorts in-place with only O(log n) recursion overhead on average.', 'The partition step is simple and reusable.'],
  limitations: ['Worst-case O(n²) with poor pivot choices.', 'Not stable.', 'Recursive calls use stack space; deep recursion can overflow.'],
  mistakes: [
    'Returning the wrong boundary index from partition.',
    'Forgetting to swap the pivot into its final position.',
    'Recursing on [low, pivotIndex] instead of [low, pivotIndex - 1], causing infinite recursion.',
    'Using a fixed first/last pivot on adversarial or sorted data.',
  ],
  takeaways: [
    'Quicksort partitions around a pivot, then sorts each side recursively.',
    'After partitioning, the pivot is in its final position.',
    'Average O(n log n); worst O(n²) when partitions are very unbalanced.',
  ],
};
