import type { ComponentType } from 'react';
import { AlgorithmLesson, type AlgorithmLessonData } from './algorithmLesson';
import { ComplexityLesson, IntroductionLesson, MemoryLesson, OperationsLesson, TypesLesson } from './lessons/fundamentals';
import {
  binarySearchLesson as BinarySearchLesson,
  exponentialSearchLesson as ExponentialSearchLesson,
  interpolationSearchLesson as InterpolationSearchLesson,
  jumpSearchLesson as JumpSearchLesson,
  linearSearchLesson as LinearSearchLesson,
} from './lessons/searching';
import {
  bubbleSortLesson as BubbleSortLesson,
  insertionSortLesson as InsertionSortLesson,
  mergeSortLesson as MergeSortLesson,
  quickSortLesson as QuickSortLesson,
  selectionSortLesson as SelectionSortLesson,
} from './lessons/sortingBasic';
import {
  bucketSortLesson as BucketSortLesson,
  countingSortLesson as CountingSortLesson,
  heapSortLesson as HeapSortLesson,
  radixSortLesson as RadixSortLesson,
  shellSortLesson as ShellSortLesson,
} from './lessons/sortingAdvanced';
import {
  frequencyCountingLesson as FrequencyCountingLesson,
  kadaneLesson as KadaneLesson,
  prefixSumLesson as PrefixSumLesson,
  slidingWindowLesson as SlidingWindowLesson,
  twoPointersLesson as TwoPointersLesson,
} from './lessons/patterns';
import { MatrixLesson } from './lessons/matrix';

export type LessonLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface LessonMeta {
  id: string;
  number: number;
  title: string;
  summary: string;
  level: LessonLevel;
  duration: string;
  component: ComponentType;
}

export interface CourseSection {
  id: string;
  title: string;
  subtitle: string;
  lessons: LessonMeta[];
}

const algorithm = (data: AlgorithmLessonData): ComponentType => {
  const Wrapped = () => <AlgorithmLesson data={data} />;
  Wrapped.displayName = 'AlgorithmLessonView';
  return Wrapped;
};

export const arrayCourse: CourseSection[] = [
  {
    id: 'fundamentals',
    title: 'Section A — Array Fundamentals',
    subtitle: 'Build the mental model before touching algorithms.',
    lessons: [
      {
        id: 'introduction',
        number: 1,
        title: 'Introduction to Arrays',
        summary: 'What arrays are, why they exist, and how indices work.',
        level: 'Beginner',
        duration: '6 min',
        component: IntroductionLesson,
      },
      {
        id: 'characteristics',
        number: 2,
        title: 'Characteristics and Types',
        summary: 'Static versus dynamic arrays, dimensions, and trade-offs.',
        level: 'Beginner',
        duration: '7 min',
        component: TypesLesson,
      },
      {
        id: 'memory',
        number: 3,
        title: 'Memory Representation',
        summary: 'Contiguous allocation, base addresses, and row-major order.',
        level: 'Beginner',
        duration: '9 min',
        component: MemoryLesson,
      },
      {
        id: 'operations',
        number: 4,
        title: 'Basic Array Operations',
        summary: 'Traverse, access, update, insert and delete with live animation.',
        level: 'Beginner',
        duration: '9 min',
        component: OperationsLesson,
      },
      {
        id: 'complexity',
        number: 5,
        title: 'Time and Space Complexity',
        summary: 'Why access is O(1), insertion is O(n), and append is amortized.',
        level: 'Beginner',
        duration: '8 min',
        component: ComplexityLesson,
      },
    ],
  },
  {
    id: 'searching',
    title: 'Section B — Searching Algorithms',
    subtitle: 'Find values efficiently, with every comparison visible.',
    lessons: [
      {
        id: 'linear-search',
        number: 6,
        title: 'Linear Search',
        summary: 'Sequential scanning on unsorted data in O(n).',
        level: 'Beginner',
        duration: '8 min',
        component: algorithm(LinearSearchLesson),
      },
      {
        id: 'binary-search',
        number: 7,
        title: 'Binary Search',
        summary: 'Halve the sorted search space with low, high and mid.',
        level: 'Beginner',
        duration: '10 min',
        component: algorithm(BinarySearchLesson),
      },
      {
        id: 'jump-search',
        number: 8,
        title: 'Jump Search',
        summary: 'Block jumps plus a short linear scan for sorted arrays.',
        level: 'Intermediate',
        duration: '8 min',
        component: algorithm(JumpSearchLesson),
      },
      {
        id: 'interpolation-search',
        number: 9,
        title: 'Interpolation Search',
        summary: 'Estimate the probe position from the target value.',
        level: 'Intermediate',
        duration: '9 min',
        component: algorithm(InterpolationSearchLesson),
      },
      {
        id: 'exponential-search',
        number: 10,
        title: 'Exponential Search',
        summary: 'Double the bound, then binary search the range.',
        level: 'Intermediate',
        duration: '8 min',
        component: algorithm(ExponentialSearchLesson),
      },
    ],
  },
  {
    id: 'sorting',
    title: 'Section C — Sorting Algorithms',
    subtitle: 'Ten algorithms, each with a fully animated data trace.',
    lessons: [
      {
        id: 'bubble-sort',
        number: 11,
        title: 'Bubble Sort',
        summary: 'Adjacent swaps bubble the largest value to the right.',
        level: 'Beginner',
        duration: '9 min',
        component: algorithm(BubbleSortLesson),
      },
      {
        id: 'selection-sort',
        number: 12,
        title: 'Selection Sort',
        summary: 'Select the minimum, then place it at the boundary.',
        level: 'Beginner',
        duration: '8 min',
        component: algorithm(SelectionSortLesson),
      },
      {
        id: 'insertion-sort',
        number: 13,
        title: 'Insertion Sort',
        summary: 'Grow a sorted prefix by inserting one key at a time.',
        level: 'Beginner',
        duration: '9 min',
        component: algorithm(InsertionSortLesson),
      },
      {
        id: 'merge-sort',
        number: 14,
        title: 'Merge Sort',
        summary: 'Divide, sort halves, then merge them linearly.',
        level: 'Intermediate',
        duration: '11 min',
        component: algorithm(MergeSortLesson),
      },
      {
        id: 'quick-sort',
        number: 15,
        title: 'Quick Sort',
        summary: 'Partition around a pivot, then recurse on both sides.',
        level: 'Intermediate',
        duration: '11 min',
        component: algorithm(QuickSortLesson),
      },
      {
        id: 'heap-sort',
        number: 16,
        title: 'Heap Sort',
        summary: 'Build a max-heap, extract maxima, restore the heap.',
        level: 'Advanced',
        duration: '12 min',
        component: algorithm(HeapSortLesson),
      },
      {
        id: 'shell-sort',
        number: 17,
        title: 'Shell Sort',
        summary: 'Generalized insertion sort with shrinking gaps.',
        level: 'Advanced',
        duration: '9 min',
        component: algorithm(ShellSortLesson),
      },
      {
        id: 'counting-sort',
        number: 18,
        title: 'Counting Sort',
        summary: 'Sort without comparisons using value counters.',
        level: 'Intermediate',
        duration: '9 min',
        component: algorithm(CountingSortLesson),
      },
      {
        id: 'radix-sort',
        number: 19,
        title: 'Radix Sort',
        summary: 'Stable digit-by-digit passes from least significant.',
        level: 'Advanced',
        duration: '10 min',
        component: algorithm(RadixSortLesson),
      },
      {
        id: 'bucket-sort',
        number: 20,
        title: 'Bucket Sort',
        summary: 'Scatter into value ranges, sort buckets, gather back.',
        level: 'Advanced',
        duration: '9 min',
        component: algorithm(BucketSortLesson),
      },
    ],
  },
  {
    id: 'patterns',
    title: 'Section D — Problem-Solving Patterns',
    subtitle: 'Reusable techniques that turn O(n²) scans into O(n).',
    lessons: [
      {
        id: 'two-pointers',
        number: 21,
        title: 'Two Pointers',
        summary: 'Move two indices inward to find pairs in sorted data.',
        level: 'Intermediate',
        duration: '8 min',
        component: algorithm(TwoPointersLesson),
      },
      {
        id: 'sliding-window',
        number: 22,
        title: 'Sliding Window',
        summary: 'Reuse overlap while a contiguous window moves.',
        level: 'Intermediate',
        duration: '8 min',
        component: algorithm(SlidingWindowLesson),
      },
      {
        id: 'prefix-sum',
        number: 23,
        title: 'Prefix Sum',
        summary: 'Precompute cumulative totals for O(1) range sums.',
        level: 'Intermediate',
        duration: '8 min',
        component: algorithm(PrefixSumLesson),
      },
      {
        id: 'frequency-counting',
        number: 24,
        title: 'Frequency Counting',
        summary: 'Count occurrences to solve duplicate and mode problems.',
        level: 'Beginner',
        duration: '7 min',
        component: algorithm(FrequencyCountingLesson),
      },
      {
        id: 'kadane',
        number: 25,
        title: "Kadane's Algorithm",
        summary: 'Find the maximum contiguous subarray sum in one pass.',
        level: 'Advanced',
        duration: '9 min',
        component: algorithm(KadaneLesson),
      },
    ],
  },
  {
    id: 'multidimensional',
    title: 'Section E — Multidimensional Arrays',
    subtitle: 'Move from a line of values to a grid.',
    lessons: [
      {
        id: 'matrix',
        number: 26,
        title: '2D Arrays and Matrix Traversal',
        summary: 'Rows, columns, row-major addresses, and traversals.',
        level: 'Intermediate',
        duration: '10 min',
        component: MatrixLesson,
      },
    ],
  },
];

export const arrayLessons: LessonMeta[] = arrayCourse.flatMap((section) => section.lessons);

export const lessonById = new Map(arrayLessons.map((lesson) => [lesson.id, lesson]));

export const findLessonSection = (lessonId: string): CourseSection | undefined =>
  arrayCourse.find((section) => section.lessons.some((lesson) => lesson.id === lessonId));
