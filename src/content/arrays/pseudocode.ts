export const pseudocode = {
  linearSearch: `LINEAR-SEARCH(A, target)
  for i = 0 to A.length - 1
    if A[i] == target
      return i
  return -1`,

  binarySearch: `BINARY-SEARCH(A, target)          // A is sorted
  low = 0
  high = A.length - 1
  while low <= high
    mid = floor((low + high) / 2)
    if A[mid] == target
      return mid
    else if A[mid] < target
      low = mid + 1
    else
      high = mid - 1
  return -1`,

  jumpSearch: `JUMP-SEARCH(A, target)            // A is sorted
  block = floor(sqrt(A.length))
  previous = 0
  current = min(block, A.length) - 1
  while A[current] < target
    previous = current + 1
    current = min(current + block, A.length - 1)
    if previous >= A.length
      return -1
  for i = previous to current
    if A[i] == target
      return i
    if A[i] > target
      break
  return -1`,

  interpolationSearch: `INTERPOLATION-SEARCH(A, target)   // A is sorted
  low = 0
  high = A.length - 1
  while low <= high and A[low] <= target <= A[high]
    if A[high] == A[low]
      return low if A[low] == target else -1
    pos = low + (target - A[low]) * (high - low)
                    / (A[high] - A[low])
    if A[pos] == target
      return pos
    else if A[pos] < target
      low = pos + 1
    else
      high = pos - 1
  return -1`,

  exponentialSearch: `EXPONENTIAL-SEARCH(A, target)     // A is sorted
  if A.length == 0: return -1
  if A[0] == target: return 0
  bound = 1
  while bound < A.length and A[bound] < target
    bound = bound * 2
  low = bound / 2
  high = min(bound, A.length - 1)
  return BINARY-SEARCH(A, target, low, high)`,

  bubbleSort: `BUBBLE-SORT(A)
  for pass = 0 to A.length - 2
    swapped = false
    for j = 0 to A.length - 2 - pass
      if A[j] > A[j + 1]
        swap A[j], A[j + 1]
        swapped = true
    if swapped == false
      break`,

  selectionSort: `SELECTION-SORT(A)
  for start = 0 to A.length - 2
    minIndex = start
    for i = start + 1 to A.length - 1
      if A[i] < A[minIndex]
        minIndex = i
    if minIndex != start
      swap A[start], A[minIndex]`,

  insertionSort: `INSERTION-SORT(A)
  for i = 1 to A.length - 1
    key = A[i]
    j = i - 1
    while j >= 0 and A[j] > key
      A[j + 1] = A[j]
      j = j - 1
    A[j + 1] = key`,

  mergeSort: `MERGE-SORT(A, low, high)
  if low >= high: return
  mid = floor((low + high) / 2)
  MERGE-SORT(A, low, mid)
  MERGE-SORT(A, mid + 1, high)
  MERGE(A, low, mid, high)

MERGE(A, low, mid, high)
  copy A[low..mid] into left
  copy A[mid+1..high] into right
  i = 0; j = 0; write = low
  while i < left.length and j < right.length
    if left[i] <= right[j]
      A[write] = left[i]; i = i + 1
    else
      A[write] = right[j]; j = j + 1
    write = write + 1
  copy any remaining left or right values`,

  quickSort: `QUICK-SORT(A, low, high)
  if low < high
    pivotIndex = PARTITION(A, low, high)
    QUICK-SORT(A, low, pivotIndex - 1)
    QUICK-SORT(A, pivotIndex + 1, high)

PARTITION(A, low, high)
  pivot = A[high]
  boundary = low
  for j = low to high - 1
    if A[j] < pivot
      swap A[boundary], A[j]
      boundary = boundary + 1
  swap A[boundary], A[high]
  return boundary`,

  heapSort: `HEAP-SORT(A)
  for root = floor(A.length / 2) - 1 down to 0
    HEAPIFY(A, A.length, root)
  for end = A.length - 1 down to 1
    swap A[0], A[end]
    HEAPIFY(A, end, 0)

HEAPIFY(A, size, root)
  largest = root
  left = 2 * root + 1
  right = 2 * root + 2
  if left < size and A[left] > A[largest]: largest = left
  if right < size and A[right] > A[largest]: largest = right
  if largest != root
    swap A[root], A[largest]
    HEAPIFY(A, size, largest)`,

  shellSort: `SHELL-SORT(A)
  gap = floor(A.length / 2)
  while gap > 0
    for i = gap to A.length - 1
      key = A[i]
      j = i
      while j >= gap and A[j - gap] > key
        A[j] = A[j - gap]
        j = j - gap
      A[j] = key
    gap = floor(gap / 2)`,

  countingSort: `COUNTING-SORT(A)
  smallest = min(A); largest = max(A)
  counts = array of zeros of size (largest - smallest + 1)
  for each value in A
    counts[value - smallest] = counts[value - smallest] + 1
  write = 0
  for value = smallest to largest
    repeat counts[value - smallest] times
      A[write] = value
      write = write + 1`,

  radixSort: `RADIX-SORT(A)                     // non-negative values
  highest = max(A)
  for place = 1; highest / place > 0; place = place * 10
    create 10 empty buckets
    for each value in A
      digit = floor(value / place) % 10
      append value to buckets[digit]
    flatten buckets back into A in order 0..9`,

  bucketSort: `BUCKET-SORT(A)
  bucketCount = ceil(sqrt(A.length))
  smallest = min(A); largest = max(A)
  width = (largest - smallest + 1) / bucketCount
  for each value in A
    bucketIndex = floor((value - smallest) / width)
    append value to buckets[bucketIndex]
  for each bucket
    sort the bucket
  concatenate the sorted buckets`,

  twoPointers: `TWO-POINTERS-SUM(A, target)       // A is sorted
  left = 0
  right = A.length - 1
  while left < right
    sum = A[left] + A[right]
    if sum == target: return (left, right)
    if sum < target: left = left + 1
    else: right = right - 1
  return not found`,

  slidingWindow: `MAX-WINDOW-SUM(A, k)
  sum = sum of A[0..k-1]
  best = sum
  for start = 1 to A.length - k
    sum = sum - A[start - 1] + A[start + k - 1]
    best = max(best, sum)
  return best`,

  prefixSum: `BUILD-PREFIX(A)
  prefix[0] = 0
  for i = 0 to A.length - 1
    prefix[i + 1] = prefix[i] + A[i]
  return prefix

RANGE-SUM(prefix, left, right)
  return prefix[right + 1] - prefix[left]`,

  frequency: `FREQUENCY-COUNT(A)
  counts = empty map
  for each value in A
    counts[value] = counts[value] + 1
  return counts`,

  kadane: `MAX-SUBARRAY-SUM(A)
  current = A[0]
  best = A[0]
  for i = 1 to A.length - 1
    current = max(A[i], current + A[i])
    best = max(best, current)
  return best`,
} as const;
