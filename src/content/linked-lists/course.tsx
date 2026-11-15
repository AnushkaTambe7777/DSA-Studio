import type { ComponentType } from 'react';


import { IntroductionLesson } from './lessons/fundamentals';
import { NodesPointersLesson } from './lessons/fundamentals';
import { MemoryLesson } from './lessons/fundamentals';
import { TypesLesson } from './lessons/fundamentals';
import { TraversalLesson } from './lessons/fundamentals';
import { InsertionLesson } from './lessons/basic';
import { DeletionLesson } from './lessons/basic';
import { SearchingLesson } from './lessons/basic';
import { UpdatingLesson } from './lessons/basic';
import { LengthCountingLesson } from './lessons/basic';
import { ImplementationLesson } from './lessons/basic';
import { ReverseLesson } from './lessons/algorithms';
import { MiddleNodeLesson } from './lessons/algorithms';
import { NthFromEndLesson } from './lessons/algorithms';
import { CycleDetectionLesson } from './lessons/algorithms';
import { RemoveCycleLesson } from './lessons/algorithms';
import { MergeSortedLesson } from './lessons/algorithms';
import { PalindromeLesson } from './lessons/algorithms';
import { RemoveDuplicatesLesson } from './lessons/patterns';
import { SwapPairsLesson } from './lessons/patterns';
import { RotateListLesson } from './lessons/patterns';
import { SortListLesson } from './lessons/patterns';
import { AddTwoNumbersLesson } from './lessons/patterns';
import { DoublyLinkedListLesson } from './lessons/advanced';
import { CircularLinkedListLesson } from './lessons/advanced';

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

export const linkedListCourse: CourseSection[] = [
  {
    id: 'fundamentals',
    title: 'Section A — Linked List Fundamentals',
    subtitle: 'Build the mental model before touching algorithms.',
    lessons: [
      {
        id: 'introduction',
        number: 1,
        title: 'Introduction to Linked Lists',
        summary: 'What is a linked list? Why linked lists exist. Difference between arrays and linked lists. Real-world applications.',
        level: 'Beginner',
        duration: '6 min',
        component: IntroductionLesson,
      },
      {
        id: 'nodes-pointers',
        number: 2,
        title: 'Nodes, Pointers and References',
        summary: 'Understanding nodes. Data and next pointer. Head and tail. How nodes connect.',
        level: 'Beginner',
        duration: '7 min',
        component: NodesPointersLesson,
      },
      {
        id: 'memory',
        number: 3,
        title: 'Memory Representation',
        summary: 'Dynamic memory allocation. Non-contiguous memory locations. How pointers connect scattered memory blocks. Understanding NULL. Visual comparison with contiguous array memory.',
        level: 'Beginner',
        duration: '9 min',
        component: MemoryLesson,
      },
      {
        id: 'types',
        number: 4,
        title: 'Types of Linked Lists',
        summary: 'Singly Linked List. Doubly Linked List. Circular Singly Linked List. Circular Doubly Linked List.',
        level: 'Beginner',
        duration: '8 min',
        component: TypesLesson,
      },
      {
        id: 'traversal-access',
        number: 5,
        title: 'Traversal and Access',
        summary: 'Understanding traversal. Moving through nodes using pointers. Accessing elements. Why random access is inefficient.',
        level: 'Beginner',
        duration: '8 min',
        component: TraversalLesson,
      },
    ],
  },
  {
    id: 'basic-operations',
    title: 'Section B — Basic Linked List Operations',
    subtitle: 'Insertion, deletion, search, and updates.',
    lessons: [
      {
        id: 'insertion',
        number: 6,
        title: 'Insertion Operations',
        summary: 'Insert at the beginning. Insert at the end. Insert at a specific position. Pointer reassignment visualization.',
        level: 'Beginner',
        duration: '9 min',
        component: InsertionLesson,
      },
      {
        id: 'deletion',
        number: 7,
        title: 'Deletion Operations',
        summary: 'Delete the first node. Delete the last node. Delete a node at a specific position. Updating links and handling edge cases.',
        level: 'Beginner',
        duration: '9 min',
        component: DeletionLesson,
      },
      {
        id: 'search',
        number: 8,
        title: 'Searching in a Linked List',
        summary: 'Linear traversal. Searching for a target value. Handling unsuccessful searches.',
        level: 'Beginner',
        duration: '8 min',
        component: SearchingLesson,
      },
      {
        id: 'updating',
        number: 9,
        title: 'Updating Node Values',
        summary: 'Finding a node. Modifying its data. Understanding pointer preservation.',
        level: 'Beginner',
        duration: '7 min',
        component: UpdatingLesson,
      },
      {
        id: 'length-counting',
        number: 10,
        title: 'Length and Counting Nodes',
        summary: 'Counting nodes through traversal. Empty and single-node lists. Time complexity.',
        level: 'Beginner',
        duration: '6 min',
        component: LengthCountingLesson,
      },
      {
        id: 'implementation',
        number: 11,
        title: 'Linked List Implementation',
        summary: 'Node structure. Creating a linked list. Building and connecting nodes. Implementing basic operations. Language-specific implementation examples.',
        level: 'Beginner',
        duration: '10 min',
        component: ImplementationLesson,
      },
    ],
  },
  {
    id: 'algorithms',
    title: 'Section C — Common Linked List Algorithms',
    subtitle: 'Core algorithms every developer should know.',
    lessons: [
      {
        id: 'reverse',
        number: 12,
        title: 'Reversing a Linked List',
        summary: 'Iterative reversal. Previous, current and next pointers. Reversing links step by step.',
        level: 'Intermediate',
        duration: '10 min',
        component: ReverseLesson,
      },
      {
        id: 'middle-node',
        number: 13,
        title: 'Finding the Middle Node',
        summary: 'Slow and fast pointer technique. Understanding pointer movement. Handling even and odd lengths.',
        level: 'Intermediate',
        duration: '8 min',
        component: MiddleNodeLesson,
      },
      {
        id: 'nth-from-end',
        number: 14,
        title: 'Nth Node from the End',
        summary: 'Two-pointer technique. Maintaining a fixed gap. Finding the target node.',
        level: 'Intermediate',
        duration: '7 min',
        component: NthFromEndLesson,
      },
      {
        id: 'cycle-detection',
        number: 15,
        title: 'Cycle Detection — Floyd\'s Algorithm',
        summary: 'Slow and fast pointers. Detecting a cycle. Understanding why the pointers eventually meet.',
        level: 'Intermediate',
        duration: '9 min',
        component: CycleDetectionLesson,
      },
      {
        id: 'remove-cycle',
        number: 16,
        title: 'Detecting and Removing a Cycle',
        summary: 'Finding the cycle starting point. Identifying the previous node. Breaking the cycle safely.',
        level: 'Intermediate',
        duration: '9 min',
        component: RemoveCycleLesson,
      },
      {
        id: 'merge-sorted',
        number: 17,
        title: 'Merging Two Sorted Linked Lists',
        summary: 'Comparing node values. Choosing the smaller node. Connecting nodes into a sorted list.',
        level: 'Intermediate',
        duration: '9 min',
        component: MergeSortedLesson,
      },
      {
        id: 'palindrome',
        number: 18,
        title: 'Palindrome Linked List',
        summary: 'Finding the middle. Reversing the second half. Comparing corresponding nodes.',
        level: 'Intermediate',
        duration: '9 min',
        component: PalindromeLesson,
      },
    ],
  },
  {
    id: 'patterns',
    title: 'Section D — Problem-Solving Patterns',
    subtitle: 'Reusable techniques that turn O(n²) scans into O(n).',
    lessons: [
      {
        id: 'remove-duplicates',
        number: 19,
        title: 'Removing Duplicates',
        summary: 'Removing duplicates from a sorted linked list. Handling consecutive duplicate values. Preserving the remaining links.',
        level: 'Intermediate',
        duration: '7 min',
        component: RemoveDuplicatesLesson,
      },
      {
        id: 'swap-pairs',
        number: 20,
        title: 'Swapping Nodes in Pairs',
        summary: 'Swapping adjacent nodes. Understanding pointer reassignment. Handling odd-length lists.',
        level: 'Intermediate',
        duration: '7 min',
        component: SwapPairsLesson,
      },
      {
        id: 'rotate-list',
        number: 21,
        title: 'Rotating a Linked List',
        summary: 'Understanding right rotation. Connecting the tail to the head. Finding the new tail and head. Breaking the temporary cycle.',
        level: 'Intermediate',
        duration: '8 min',
        component: RotateListLesson,
      },
      {
        id: 'sort-list',
        number: 22,
        title: 'Sorting a Linked List',
        summary: 'Why merge sort works well for linked lists. Splitting the list. Recursively sorting sublists. Merging sorted lists.',
        level: 'Advanced',
        duration: '10 min',
        component: SortListLesson,
      },
      {
        id: 'add-two-numbers',
        number: 23,
        title: 'Add Two Numbers Represented by Linked Lists',
        summary: 'Understanding digit representation. Adding corresponding nodes. Carry propagation. Constructing the resulting list.',
        level: 'Advanced',
        duration: '9 min',
        component: AddTwoNumbersLesson,
      },
    ],
  },
  {
    id: 'advanced',
    title: 'Section E — Advanced Linked List Structures',
    subtitle: 'Doubly linked lists and circular linked lists.',
    lessons: [
      {
        id: 'doubly-linked-list',
        number: 24,
        title: 'Doubly Linked Lists',
        summary: 'Previous and next pointers. Forward and backward traversal. Insertion and deletion. Memory representation.',
        level: 'Advanced',
        duration: '8 min',
        component: DoublyLinkedListLesson,
      },
      {
        id: 'circular-linked-list',
        number: 25,
        title: 'Circular Linked Lists',
        summary: 'Circular singly linked lists. Circular doubly linked lists. Traversal and termination conditions. Insertion and deletion. Real-world applications.',
        level: 'Advanced',
        duration: '7 min',
        component: CircularLinkedListLesson,
      },
    ],
  },
];

export const linkedListLessons: LessonMeta[] = linkedListCourse.flatMap((section) => section.lessons);

export const lessonById = new Map(linkedListLessons.map((lesson) => [lesson.id, lesson]));

export const findLessonSection = (lessonId: string): import('./course').CourseSection | undefined =>
  linkedListCourse.find((section) => section.lessons.some((lesson) => lesson.id === lessonId));