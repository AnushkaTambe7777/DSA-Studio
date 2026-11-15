import type { ComponentType } from 'react';
import { IntroLesson } from './lessons/lesson01_intro';
import { StructureLesson } from './lessons/lesson02_structure';
import { MemoryLesson } from './lessons/lesson03_memory';
import { TypesLesson } from './lessons/lesson04_types';
import { OperationsLesson } from './lessons/lesson05_operations';
import { ArrayImplLesson } from './lessons/lesson06_array_impl';
import { LinkedImplLesson } from './lessons/lesson07_linked_impl';
import { EnqueueDequeueLesson } from './lessons/lesson08_enqueue_dequeue';
import { CircularQueueLesson } from './lessons/lesson09_circular';
import { DequeImplLesson } from './lessons/lesson10_deque';
import { PriorityQueueLesson } from './lessons/lesson11_priority';
import { ReverseQueueLesson } from './lessons/lesson12_reverse_queue';
import { ReverseKLesson } from './lessons/lesson13_reverse_k';
import { InterleaveLesson } from './lessons/lesson14_interleave';
import { GenerateBinaryLesson } from './lessons/lesson15_generate_binary';
import { FirstNonRepeatingLesson } from './lessons/lesson16_first_non_repeating';
import { QueueUsingStacksLesson } from './lessons/lesson17_queue_using_stacks';
import { StackUsingQueuesLesson } from './lessons/lesson18_stack_using_queues';
import { SlidingWindowMaxLesson } from './lessons/lesson19_sliding_window_max';
import { FirstNegativeWindowLesson } from './lessons/lesson20_first_negative_window';
import { RottenOrangesLesson } from './lessons/lesson21_rotten_oranges';
import { LevelOrderLesson } from './lessons/lesson22_level_order';
import { CircularTourLesson } from './lessons/lesson23_circular_tour';
import { GraphBFSLesson } from './lessons/lesson24_graph_bfs';
import { MonotonicSchedulingLesson } from './lessons/lesson25_monotonic_scheduling';

export type QueueLessonLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface QueueLessonMeta {
  id: string;
  number: number;
  title: string;
  summary: string;
  level: QueueLessonLevel;
  duration: string;
  component: ComponentType;
}

export interface QueueCourseSection {
  id: string;
  title: string;
  subtitle: string;
  lessons: QueueLessonMeta[];
}

export const queueCourse: QueueCourseSection[] = [
  {
    id: 'fundamentals',
    title: 'Section A — Queue Fundamentals',
    subtitle: 'Understand FIFO behavior, structure, memory, and core operations.',
    lessons: [
      { id: 'introduction', number: 1, title: 'Introduction to Queues', summary: 'What is a queue? Why queues exist. FIFO principle. Real-world applications. Queue vs Array vs Linked List.', level: 'Beginner', duration: '6 min', component: IntroLesson },
      { id: 'structure-pointers', number: 2, title: 'Queue Structure and Pointers', summary: 'FRONT and REAR pointers. Enqueue and dequeue positions. Queue boundaries and conditions.', level: 'Beginner', duration: '6 min', component: StructureLesson },
      { id: 'memory-representation', number: 3, title: 'Memory Representation of Queues', summary: 'Array-based queues. Linked list-based queues. Contiguous vs dynamic storage. Pointer relationships.', level: 'Beginner', duration: '7 min', component: MemoryLesson },
      { id: 'types-of-queues', number: 4, title: 'Types of Queues', summary: 'Simple queue, circular queue, deque, and priority queue.', level: 'Beginner', duration: '7 min', component: TypesLesson },
      { id: 'operations-complexity', number: 5, title: 'Queue Operations and Complexity', summary: 'enqueue, dequeue, peek, rear, isEmpty, isFull and time/space complexity.', level: 'Beginner', duration: '7 min', component: OperationsLesson },
    ],
  },
  {
    id: 'implementations',
    title: 'Section B — Queue Implementations',
    subtitle: 'Build queues using arrays and linked lists with detailed execution.',
    lessons: [
      { id: 'array-implementation', number: 6, title: 'Implementing Queue Using Arrays', summary: 'Fixed-size array, enqueue/dequeue, overflow/underflow, and limitations.', level: 'Beginner', duration: '8 min', component: ArrayImplLesson },
      { id: 'linked-implementation', number: 7, title: 'Implementing Queue Using Linked Lists', summary: 'Node-based queue, FRONT/REAR pointers, dynamic memory.', level: 'Beginner', duration: '8 min', component: LinkedImplLesson },
      { id: 'enqueue-dequeue-detailed', number: 8, title: 'Enqueue and Dequeue — Detailed Execution', summary: 'Step-by-step state, pointer movement, memory updates, edge cases.', level: 'Intermediate', duration: '8 min', component: EnqueueDequeueLesson },
      { id: 'circular-queue', number: 9, title: 'Circular Queue Implementation', summary: 'Circular array, modulo arithmetic, wraparound, fixed-size reuse.', level: 'Intermediate', duration: '9 min', component: CircularQueueLesson },
      { id: 'deque-implementation', number: 10, title: 'Double-Ended Queue (Deque) Implementation', summary: 'Insert/delete at both ends, array and linked implementations, restricted deques.', level: 'Intermediate', duration: '9 min', component: DequeImplLesson },
      { id: 'priority-queue', number: 11, title: 'Priority Queue Implementation', summary: 'Priority ordering, array/heap structures, insertion/deletion behavior.', level: 'Intermediate', duration: '9 min', component: PriorityQueueLesson },
    ],
  },
  {
    id: 'classic-algorithms',
    title: 'Section C — Classic Queue Algorithms',
    subtitle: 'Apply queues and auxiliary structures to solve core problems.',
    lessons: [
      { id: 'reverse-queue', number: 12, title: 'Reverse a Queue', summary: 'Reverse order using a stack or recursion while preserving queue behavior.', level: 'Intermediate', duration: '7 min', component: ReverseQueueLesson },
      { id: 'reverse-first-k', number: 13, title: 'Reverse First K Elements of a Queue', summary: 'Use stack for first K and queue rotation to preserve remaining order.', level: 'Intermediate', duration: '8 min', component: ReverseKLesson },
      { id: 'interleave-halves', number: 14, title: 'Interleave First and Second Half of a Queue', summary: 'Split and merge halves alternately using an auxiliary queue.', level: 'Intermediate', duration: '8 min', component: InterleaveLesson },
      { id: 'generate-binary', number: 15, title: 'Generate Binary Numbers from 1 to N Using Queue', summary: 'Generate binary sequence by enqueuing "s0" and "s1" patterns.', level: 'Intermediate', duration: '8 min', component: GenerateBinaryLesson },
      { id: 'first-non-repeating', number: 16, title: 'First Non-Repeating Character in a Stream', summary: 'Track frequency and queue candidates to answer stream queries.', level: 'Intermediate', duration: '8 min', component: FirstNonRepeatingLesson },
      { id: 'queue-using-stacks', number: 17, title: 'Implement Queue Using Two Stacks', summary: 'Simulate FIFO behavior with two LIFO stacks and transfer steps.', level: 'Intermediate', duration: '8 min', component: QueueUsingStacksLesson },
      { id: 'stack-using-queues', number: 18, title: 'Implement Stack Using Two Queues', summary: 'Simulate LIFO behavior with two FIFO queues.', level: 'Intermediate', duration: '8 min', component: StackUsingQueuesLesson },
    ],
  },
  {
    id: 'interview-patterns',
    title: 'Section D — Interview Problem-Solving Patterns',
    subtitle: 'BFS, deques, and windowed queue techniques for interviews.',
    lessons: [
      { id: 'sliding-window-maximum', number: 19, title: 'Sliding Window Maximum Using Deque', summary: 'Maintain a monotonic deque to get each window maximum efficiently.', level: 'Advanced', duration: '9 min', component: SlidingWindowMaxLesson },
      { id: 'first-negative-window', number: 20, title: 'First Negative Number in Every Window of Size K', summary: 'Track negative candidates in a queue across sliding windows.', level: 'Advanced', duration: '8 min', component: FirstNegativeWindowLesson },
      { id: 'rotten-oranges', number: 21, title: 'Rotten Oranges — Multi-Source BFS', summary: 'Use a queue for simultaneous BFS spread over a grid.', level: 'Advanced', duration: '9 min', component: RottenOrangesLesson },
      { id: 'level-order-traversal', number: 22, title: 'Binary Tree Level Order Traversal', summary: 'Traverse a tree level by level using a queue.', level: 'Advanced', duration: '8 min', component: LevelOrderLesson },
      { id: 'circular-tour-gas-station', number: 23, title: 'Circular Tour / Gas Station Problem', summary: 'Queue/circular traversal reasoning to find feasible starting point.', level: 'Advanced', duration: '9 min', component: CircularTourLesson },
    ],
  },
  {
    id: 'advanced-applications',
    title: 'Section E — Advanced Queue Applications',
    subtitle: 'Graph traversal and monotonic/priority scheduling applications.',
    lessons: [
      { id: 'graph-bfs', number: 24, title: 'Breadth-First Search (BFS) in Graphs', summary: 'Queue-driven graph traversal, visited tracking, shortest paths in unweighted graphs.', level: 'Advanced', duration: '9 min', component: GraphBFSLesson },
      { id: 'monotonic-priority-scheduling', number: 25, title: 'Monotonic Queue and Priority-Based Scheduling', summary: 'Monotonic queue optimization and priority-ordered task execution.', level: 'Advanced', duration: '9 min', component: MonotonicSchedulingLesson },
    ],
  },
];

export const queueLessons: QueueLessonMeta[] = queueCourse.flatMap((section) => section.lessons);
export const lessonById = new Map(queueLessons.map((lesson) => [lesson.id, lesson]));
export const findLessonSection = (lessonId: string): QueueCourseSection | undefined =>
  queueCourse.find((section) => section.lessons.some((lesson) => lesson.id === lessonId));
