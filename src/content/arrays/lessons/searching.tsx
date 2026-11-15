import VizPlayer from '../../../components/viz/VizPlayer';
import { Callout } from '../../../components/lesson/LessonUI';
import { buildSearchSteps } from '../../../lib/viz/searching';
import type { AlgorithmLessonData } from '../algorithmLesson';
import {
  binarySearchCode,
  exponentialSearchCode,
  interpolationSearchCode,
  jumpSearchCode,
  linearSearchCode,
} from '../code';
import { pseudocode } from '../pseudocode';

export const linearSearchLesson: AlgorithmLessonData = {
  objectives: [
    'Explain how linear search examines elements from left to right.',
    'Trace the comparison count for best, average and worst cases.',
    'Recognize when linear search is the only practical option.',
    'Run and control a step-by-step linear search visualization.',
  ],
  concept: (
    <>
      <p>
        <strong>Linear search</strong> (also called sequential search) checks each element of an array in order
        until it finds the target value or reaches the end. It is the simplest searching algorithm and it makes
        no assumptions about the order of the data.
      </p>
      <p>
        Because the array does not need to be sorted, linear search can be used on any array. The price is that it
        may need to inspect every element before it gives up.
      </p>
    </>
  ),
  intuition: (
    <>
      <p>
        Imagine looking for a specific key in an unsorted drawer. You have no labels to guide you, so you pick up
        one key at a time and compare it to the one you want. Sometimes it is the first key, sometimes it is the
        last, and sometimes it is not in the drawer at all.
      </p>
      <p>
        That is exactly what the computer does: compare, move right, compare, move right. No shortcuts, but no
        preparation required.
      </p>
    </>
  ),
  steps: [
    { title: 'Start at index 0', detail: 'Set the current index to the first element and read its value.' },
    { title: 'Compare', detail: 'Check whether the current value equals the target.' },
    { title: 'Match found', detail: 'Return the current index immediately when the values are equal.' },
    { title: 'Advance', detail: 'If the values differ, move to the next index and repeat.' },
    { title: 'End of array', detail: 'If no element matched, report that the target is not present.' },
  ],
  visual: (
    <VizPlayer
      title="Linear Search Visualizer"
      description="Watch the scan pointer move one slot at a time. Change the array or target, then play, pause, or step backward and forward."
      buildSteps={(array, target) => buildSearchSteps('linear', array, target)}
      initialArray={[12, 7, 25, 3, 18, 9]}
      initialTarget={25}
      targetLabel="Target"
      showTarget
      randomizeTarget
      accent="blue"
      note="Try a value that is not in the array to see the complete not-found path."
    />
  ),
  pseudocode: pseudocode.linearSearch,
  code: linearSearchCode,
  codeNote:
    'Python lists are dynamic and can grow or shrink. The C++ vector and Java array examples show the same sequential scan with different container rules.',
  complexity: [
    { operation: 'Best case (first element)', best: 'O(1)', average: 'O(1)', worst: 'O(1)', space: 'O(1)' },
    { operation: 'Average case', best: '—', average: 'O(n)', worst: 'O(n)', space: 'O(1)' },
    { operation: 'Worst case (last or absent)', best: '—', average: '—', worst: 'O(n)', space: 'O(1)' },
  ],
  properties: [
    { label: 'Time', value: 'O(n)', tone: 'orange' },
    { label: 'Space', value: 'O(1)', tone: 'green' },
    { label: 'Sorted data needed', value: 'No', tone: 'blue' },
    { label: 'Approach', value: 'Sequential', tone: 'slate' },
  ],
  advantages: [
    'Works on sorted and unsorted arrays.',
    'Extremely simple to implement and debug.',
    'Needs no extra memory or preprocessing.',
  ],
  limitations: [
    'Slow for large arrays because it may inspect every element.',
    'Cannot use the ordering of the data to skip work.',
  ],
  mistakes: [
    'Assuming the array must be sorted — linear search does not require it.',
    'Off-by-one loop bounds that either skip the last element or read past the end.',
    'Forgetting to return -1 (or an equivalent sentinel) when the target is absent.',
  ],
  takeaways: [
    'Linear search is the baseline: O(n) time and O(1) extra space.',
    'Best case is one comparison, worst case is n comparisons.',
    'If the array is sorted, binary search or jump search can do better.',
  ],
};

export const binarySearchLesson: AlgorithmLessonData = {
  objectives: [
    'Describe the sorted-array prerequisite for binary search.',
    'Track the low, high and mid pointers during execution.',
    'Explain how each comparison halves the search space.',
    'Compare iterative and recursive binary search.',
  ],
  concept: (
    <>
      <p>
        <strong>Binary search</strong> repeatedly divides a sorted array in half. It looks at the middle element:
        if that element is the target, it stops; if the middle is too small, the target must be in the right half;
        if the middle is too large, the target must be in the left half.
      </p>
      <p>
        The array <strong>must be sorted</strong>. Without ordering, discarding half of the data would be invalid
        because the target could be anywhere.
      </p>
    </>
  ),
  intuition: (
    <>
      <p>
        Think of guessing a number between 1 and 100 with “higher or lower” feedback. A good player always guesses
        the midpoint. Each wrong guess eliminates half of the remaining possibilities, so only about seven guesses
        are needed for 100 numbers.
      </p>
      <p>
        Binary search applies the same idea: the middle comparison tells you which half can be ignored.
      </p>
    </>
  ),
  steps: [
    { title: 'Initialize', detail: 'Set low = 0 and high = length - 1.' },
    { title: 'Compute mid', detail: 'mid = floor((low + high) / 2).' },
    { title: 'Compare', detail: 'Compare A[mid] with the target.' },
    { title: 'Found', detail: 'If they are equal, return mid.' },
    { title: 'Go right', detail: 'If A[mid] < target, set low = mid + 1.' },
    { title: 'Go left', detail: 'If A[mid] > target, set high = mid - 1.' },
    { title: 'Stop', detail: 'If low > high, the search space is empty and the target is absent.' },
  ],
  visual: (
    <VizPlayer
      title="Binary Search Visualizer"
      description="The dimmed cells are outside the active search range. Follow the low, mid and high pointers as the range shrinks."
      buildSteps={(array, target) => buildSearchSteps('binary', array, target)}
      initialArray={[2, 5, 8, 12, 16, 23, 38, 56, 72, 91]}
      initialTarget={23}
      targetLabel="Target"
      showTarget
      sortInput
      randomizeTarget
      accent="green"
      note="The array is a sorted set; custom input is sorted before the search runs."
    />
  ),
  pseudocode: pseudocode.binarySearch,
  code: binarySearchCode,
  codeNote:
    'Use mid = low + (high - low) / 2 in C++ and Java to avoid integer overflow on very large indices. Python integers do not overflow.',
  complexity: [
    { operation: 'Best case (middle match)', best: 'O(1)', average: 'O(1)', worst: 'O(1)', space: 'O(1)' },
    { operation: 'Average case', best: '—', average: 'O(log n)', worst: 'O(log n)', space: 'O(1)' },
    { operation: 'Worst case', best: '—', average: '—', worst: 'O(log n)', space: 'O(1)' },
    { operation: 'Recursive version', best: '—', average: 'O(log n)', worst: 'O(log n)', space: 'O(log n)' },
  ],
  properties: [
    { label: 'Time', value: 'O(log n)', tone: 'green' },
    { label: 'Space', value: 'O(1) iterative', tone: 'blue' },
    { label: 'Sorted data needed', value: 'Yes', tone: 'orange' },
    { label: 'Search space', value: 'Halved each step', tone: 'slate' },
  ],
  advantages: [
    'Very fast on large sorted arrays.',
    'Iterative version uses constant extra memory.',
    'The halving pattern appears in many advanced algorithms.',
  ],
  limitations: [
    'Requires sorted input; sorting costs O(n log n) once.',
    'Random access is required, so it does not fit linked lists.',
    'Insertions and deletions are expensive because sorted order must be maintained.',
  ],
  extra: (
    <Callout tone="orange" title="Iterative vs recursive">
      The iterative version keeps low and high as local variables. The recursive version calls itself on the
      remaining half: <span className="font-mono">T(n) = T(n/2) + O(1)</span>, which solves to O(log n) time but
      uses O(log n) stack space. Both are correct; the iterative form is usually preferred for arrays.
    </Callout>
  ),
  mistakes: [
    'Running binary search on an unsorted array.',
    'Using low < high instead of low <= high and missing the final candidate.',
    'Setting low = mid or high = mid instead of mid + 1 / mid - 1, which can loop forever.',
    'Computing mid as (low + high) / 2 in a language where the sum can overflow.',
  ],
  takeaways: [
    'Binary search is O(log n) but only valid on sorted, randomly accessible data.',
    'Each comparison eliminates roughly half of the candidates.',
    'The pointers low, high and mid are the whole state of the algorithm.',
  ],
};

export const jumpSearchLesson: AlgorithmLessonData = {
  objectives: [
    'Explain how jump search combines block jumps with a linear scan.',
    'Choose the block size floor(sqrt(n)) and justify it.',
    'Trace the block pointer and the linear scan inside a block.',
    'Compare jump search with linear and binary search.',
  ],
  concept: (
    <>
      <p>
        <strong>Jump search</strong> works on a sorted array. Instead of checking every element, it jumps ahead by
        a fixed block size and compares the element at the end of each block. Once it finds the block that could
        contain the target, it scans that block linearly.
      </p>
      <p>
        The optimal block size is <strong>floor(sqrt(n))</strong>, which balances the number of jumps and the number
        of comparisons inside the final block.
      </p>
    </>
  ),
  intuition: (
    <>
      <p>
        Picture a long bookshelf organized alphabetically. You do not read every spine; you jump to the end of each
        shelf section to see whether your title should be before it. Once you find the right section, you check the
        books in that section one by one.
      </p>
      <p>
        Jumping is cheap because it skips whole blocks. The final linear scan is short because the block is small.
      </p>
    </>
  ),
  steps: [
    { title: 'Pick the block size', detail: 'block = floor(sqrt(n)).' },
    { title: 'Probe block ends', detail: 'Compare A[min(block, n) - 1] with the target.' },
    { title: 'Jump forward', detail: 'If the block end is too small, advance by one block.' },
    { title: 'Locate the block', detail: 'Stop when the block end is greater than or equal to the target.' },
    { title: 'Linear scan', detail: 'Scan from the start of that block to its end.' },
    { title: 'Report', detail: 'Return the index if found; otherwise report not found.' },
  ],
  visual: (
    <VizPlayer
      title="Jump Search Visualizer"
      description="Orange marks the current block end. Green marks the block that is scanned linearly."
      buildSteps={(array, target) => buildSearchSteps('jump', array, target)}
      initialArray={[1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25]}
      initialTarget={17}
      targetLabel="Target"
      showTarget
      sortInput
      randomizeTarget
      accent="orange"
      note="The array stays sorted; custom input is sorted before searching."
    />
  ),
  pseudocode: pseudocode.jumpSearch,
  code: jumpSearchCode,
  codeNote:
    'Python uses math.sqrt and integer conversion. C++ needs <cmath> and <algorithm> for sqrt and min. Java uses Math.sqrt and Math.min.',
  complexity: [
    { operation: 'Best case', best: 'O(1)', average: 'O(1)', worst: 'O(1)', space: 'O(1)' },
    { operation: 'Average case', best: '—', average: 'O(√n)', worst: 'O(√n)', space: 'O(1)' },
    { operation: 'Worst case', best: '—', average: '—', worst: 'O(√n)', space: 'O(1)' },
  ],
  properties: [
    { label: 'Time', value: 'O(√n)', tone: 'green' },
    { label: 'Space', value: 'O(1)', tone: 'green' },
    { label: 'Sorted data needed', value: 'Yes', tone: 'orange' },
    { label: 'Block size', value: '⌊√n⌋', tone: 'blue' },
  ],
  advantages: [
    'Faster than linear search on large sorted arrays.',
    'Simple to implement compared with interpolation or exponential search.',
    'Works well when jumping backward is expensive (the scan only moves forward).',
  ],
  limitations: [
    'Slower than binary search in the worst case.',
    'Requires sorted data.',
    'Block size must be chosen carefully; the theoretical optimum assumes uniform access cost.',
  ],
  mistakes: [
    'Using jump search on an unsorted array.',
    'Forgetting to clamp the next block index to n - 1.',
    'Scanning the wrong range after the jump (the scan must start at the previous block end + 1).',
  ],
  takeaways: [
    'Jump search trades a few large jumps for a short linear scan.',
    'The block size √n balances the two costs, giving O(√n).',
    'It is a useful middle ground between linear and binary search.',
  ],
};

export const interpolationSearchLesson: AlgorithmLessonData = {
  objectives: [
    'Explain how interpolation search estimates a position from the target value.',
    'Use the interpolation formula safely on a sorted array.',
    'Identify when interpolation search beats binary search.',
    'Recognize the conditions that cause its worst-case behaviour.',
  ],
  concept: (
    <>
      <p>
        <strong>Interpolation search</strong> is an improved binary search for sorted arrays whose values are
        roughly uniformly distributed. Instead of always testing the middle, it estimates where the target should
        be based on how far the target is between the current low and high values.
      </p>
      <p>
        The estimate is computed with a linear interpolation formula. When the data is evenly spaced, this lands
        very close to the target and needs only a few probes.
      </p>
    </>
  ),
  intuition: (
    <>
      <p>
        If you are looking for page 900 in a 1000-page book, you do not open to page 500. You open near the end,
        because the page number tells you roughly where it must be. Interpolation search does the same thing using
        the numeric distance between values.
      </p>
      <p>
        The assumption is important: if the values are clustered unevenly, the estimate can be poor and the search
        degrades toward linear time.
      </p>
    </>
  ),
  steps: [
    { title: 'Initialize', detail: 'Set low = 0 and high = n - 1.' },
    { title: 'Check the range', detail: 'Stop if the target is outside A[low]..A[high].' },
    { title: 'Estimate', detail: 'Use the target’s relative distance to compute pos.' },
    { title: 'Compare', detail: 'If A[pos] equals the target, return pos.' },
    { title: 'Narrow', detail: 'Move low or high based on the comparison.' },
    { title: 'Repeat', detail: 'Continue until found or the range becomes empty.' },
  ],
  visual: (
    <VizPlayer
      title="Interpolation Search Visualizer"
      description="The probe position is estimated from the values, not chosen as the midpoint. Try uneven data to see the estimate move around."
      buildSteps={(array, target) => buildSearchSteps('interpolation', array, target)}
      initialArray={[10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120]}
      initialTarget={70}
      targetLabel="Target"
      showTarget
      sortInput
      randomizeTarget
      accent="blue"
      note="Best results need a sorted, roughly uniform array."
    />
  ),
  pseudocode: pseudocode.interpolationSearch,
  code: interpolationSearchCode,
  codeNote:
    'The multiplication can overflow 32-bit integers, so C++ and Java use a 64-bit intermediate. Python integers grow automatically.',
  complexity: [
    { operation: 'Best case (first probe hits)', best: 'O(1)', average: 'O(1)', worst: 'O(1)', space: 'O(1)' },
    { operation: 'Uniform data', best: '—', average: 'O(log log n)', worst: 'O(log log n)', space: 'O(1)' },
    { operation: 'Uneven data', best: '—', average: 'O(n)', worst: 'O(n)', space: 'O(1)' },
  ],
  properties: [
    { label: 'Time', value: 'O(log log n) typical', tone: 'green' },
    { label: 'Worst time', value: 'O(n)', tone: 'orange' },
    { label: 'Space', value: 'O(1)', tone: 'green' },
    { label: 'Sorted data needed', value: 'Yes', tone: 'blue' },
  ],
  advantages: [
    'Extremely fast on large uniformly distributed sorted data.',
    'Uses constant extra memory.',
    'Often needs fewer probes than binary search.',
  ],
  limitations: [
    'Performance collapses on skewed or clustered data.',
    'Requires sorted numeric data.',
    'The formula needs careful overflow and division-by-zero handling.',
  ],
  extra: (
    <Callout tone="red" title="The formula can fail">
      If <span className="font-mono">A[high] == A[low]</span>, the denominator is zero. Always handle that case
      before dividing, and clamp the computed position into <span className="font-mono">[low, high]</span>.
    </Callout>
  ),
  mistakes: [
    'Using interpolation search on unsorted or non-numeric data.',
    'Forgetting the equal-endpoint guard, causing division by zero.',
    'Ignoring integer overflow in the interpolation multiplication.',
    'Assuming O(log log n) even when values are heavily clustered.',
  ],
  takeaways: [
    'Interpolation search uses the value distribution to guess the next probe.',
    'It shines on uniform data and can degrade to O(n) otherwise.',
    'The estimate must always be clamped to a valid index.',
  ],
};

export const exponentialSearchLesson: AlgorithmLessonData = {
  objectives: [
    'Explain how exponential search finds a bounded range by doubling.',
    'Combine the bound-finding phase with binary search.',
    'Trace the bound, low and high values during execution.',
    'Identify when exponential search is useful for unknown-size data.',
  ],
  concept: (
    <>
      <p>
        <strong>Exponential search</strong> starts at index 0 and doubles the search bound until it covers the
        target (or reaches the end of the array). Then it runs binary search inside the narrow range between the
        previous bound and the current bound.
      </p>
      <p>
        It is especially useful when the size of the data is unknown or infinite, because it does not need the
        total length up front. It also works well when the target is near the beginning.
      </p>
    </>
  ),
  intuition: (
    <>
      <p>
        Imagine searching an endless stream of sorted numbers. You cannot jump to the middle because there is no
        middle. Instead you check positions 1, 2, 4, 8, 16, … until the value at a position is at least the target.
        Now you know a small range that must contain the answer, and binary search can finish the job.
      </p>
      <p>
        For a target near the start, the bound grows only a few times, so the search is very cheap.
      </p>
    </>
  ),
  steps: [
    { title: 'Check index 0', detail: 'Return 0 immediately if the first value matches.' },
    { title: 'Double the bound', detail: 'Start bound = 1; double it while A[bound] < target.' },
    { title: 'Set the range', detail: 'low = bound / 2, high = min(bound, n - 1).' },
    { title: 'Binary search', detail: 'Search only inside that range.' },
    { title: 'Report', detail: 'Return the found index or -1.' },
  ],
  visual: (
    <VizPlayer
      title="Exponential Search Visualizer"
      description="Watch the bound double, then switch to a binary search inside the bounded range."
      buildSteps={(array, target) => buildSearchSteps('exponential', array, target)}
      initialArray={[1, 2, 4, 8, 16, 32, 64, 128, 256, 512]}
      initialTarget={64}
      targetLabel="Target"
      showTarget
      sortInput
      randomizeTarget
      accent="green"
      note="The array is kept sorted; custom input is sorted before searching."
    />
  ),
  pseudocode: pseudocode.exponentialSearch,
  code: exponentialSearchCode,
  codeNote:
    'The helper binarySearchRange avoids duplicating the pointer logic. The bound doubles until it is at least the target, giving O(log i) probes for a target at index i.',
  complexity: [
    { operation: 'Best case (index 0)', best: 'O(1)', average: 'O(1)', worst: 'O(1)', space: 'O(1)' },
    { operation: 'Target at index i', best: '—', average: 'O(log i)', worst: 'O(log i)', space: 'O(1)' },
    { operation: 'Worst case', best: '—', average: '—', worst: 'O(log n)', space: 'O(1)' },
  ],
  properties: [
    { label: 'Time', value: 'O(log i)', tone: 'green' },
    { label: 'Worst time', value: 'O(log n)', tone: 'blue' },
    { label: 'Space', value: 'O(1)', tone: 'green' },
    { label: 'Sorted data needed', value: 'Yes', tone: 'orange' },
  ],
  advantages: [
    'Great when the target is near the beginning.',
    'Handles unbounded or unknown-size sorted data.',
    'Reuses binary search after a cheap bound-finding phase.',
  ],
  limitations: [
    'Requires sorted data and random access.',
    'For targets near the end, it is similar to binary search but with extra probes.',
    'Not suitable for linked lists or streams that cannot be indexed.',
  ],
  mistakes: [
    'Forgetting to handle an empty array or the first element separately.',
    'Letting the doubled bound exceed n - 1 without clamping.',
    'Using the wrong lower bound (it should be bound / 2).',
  ],
  takeaways: [
    'Exponential search finds a range before running binary search.',
    'Doubling the bound costs O(log i) for a target at index i.',
    'It is the right choice when the total size is unknown but the data is sorted.',
  ],
};
