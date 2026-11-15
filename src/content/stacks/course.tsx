import type { ComponentType } from 'react';
import { IntroductionLesson } from './lessons/fundamentals';
import { StackStructureLesson } from './lessons/structure';
import { StackTypesLesson } from './lessons/types';
import { BasicOperationsLesson } from './lessons/basic';
import { ComplexityLesson } from './lessons/complexity';
import { ImplementArraysLesson } from './lessons/implement_arrays';
import { ImplementLinkedListLesson } from './lessons/implement_linkedlist';
import { PushPopLesson } from './lessons/push_pop';
import { TraversalLesson } from './lessons/traversal';
import { FullImplementationLesson } from './lessons/full_implementation';
import { BalancedParenthesesLesson } from './lessons/balanced_parentheses';
import { ValidParenthesesLesson } from './lessons/valid_parentheses';
import { InfixToPostfixLesson } from './lessons/infix_to_postfix';
import { InfixToPrefixLesson } from './lessons/infix_to_prefix';
import { PostfixEvaluationLesson } from './lessons/postfix_evaluation';
import { PrefixEvaluationLesson } from './lessons/prefix_evaluation';
import { ReverseStringLesson } from './lessons/reverse_string';
import { NextGreaterLesson } from './lessons/next_greater';
import { NextSmallerLesson } from './lessons/next_smaller';
import { StockSpanLesson } from './lessons/stock_span';
import { DailyTemperaturesLesson } from './lessons/daily_temperatures';
import { MinStackLesson } from './lessons/min_stack';
import { LargestRectangleLesson } from './lessons/largest_rectangle';
import { MonotonicStackLesson } from './lessons/monotonic_stack';
import { RecursionAndBacktrackingLesson } from './lessons/recursion_and_backtracking';

export type StackLessonLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface StackLessonMeta {
  id: string;
  number: number;
  title: string;
  summary: string;
  level: StackLessonLevel;
  duration: string;
  component: ComponentType;
}

export interface StackCourseSection {
  id: string;
  title: string;
  subtitle: string;
  lessons: StackLessonMeta[];
}

export const stackCourse: StackCourseSection[] = [
  {
    id: 'fundamentals',
    title: 'Section A — Stack Fundamentals',
    subtitle: 'Build the mental model before touching algorithms.',
    lessons: [
      {
        id: 'introduction',
        number: 1,
        title: 'Introduction to Stacks',
        summary: 'What is a stack? Why stacks exist. LIFO (Last In, First Out). Real-world applications. Stack vs Array vs Linked List comparison.',
        level: 'Beginner',
        duration: '6 min',
        component: IntroductionLesson,
      },
      {
        id: 'structure',
        number: 2,
        title: 'Stack Structure and Memory Representation',
        summary: 'Stack TOP pointer. Stack organization. Memory representation. Stack overflow and underflow conditions.',
        level: 'Beginner',
        duration: '7 min',
        component: StackStructureLesson,
      },
      {
        id: 'types',
        number: 3,
        title: 'Types and Implementations',
        summary: 'Array-based stack. Linked-list-based stack. Static vs dynamic stack. Differences between implementations.',
        level: 'Beginner',
        duration: '8 min',
        component: StackTypesLesson,
      },
      {
        id: 'operations',
        number: 4,
        title: 'Basic Stack Operations',
        summary: 'Push, Pop, Peek/Top, isEmpty, isFull, Size. Live visualization of each operation.',
        level: 'Beginner',
        duration: '9 min',
        component: BasicOperationsLesson,
      },
      {
        id: 'complexity',
        number: 5,
        title: 'Time and Space Complexity',
        summary: 'Why stack operations are O(1), and where linear costs appear.',
        level: 'Beginner',
        duration: '6 min',
        component: ComplexityLesson,
      },
    ],
  },
  {
    id: 'implementation',
    title: 'Section B — Stack Implementation and Operations',
    subtitle: 'How stacks are built and how operations execute.',
    lessons: [
      {
        id: 'implement-arrays',
        number: 6,
        title: 'Implementing Stack Using Arrays',
        summary: 'Fixed-size array with TOP index. Push/Pop mechanics with overflow detection.',
        level: 'Beginner',
        duration: '9 min',
        component: ImplementArraysLesson,
      },
      {
        id: 'implement-linkedlist',
        number: 7,
        title: 'Implementing Stack Using Linked Lists',
        summary: 'Dynamic linked list with TOP pointer. No fixed capacity. Node-based push/pop.',
        level: 'Beginner',
        duration: '9 min',
        component: ImplementLinkedListLesson,
      },
      {
        id: 'push-pop',
        number: 8,
        title: 'Push and Pop — Detailed Execution',
        summary: 'Visual step-by-step of push and pop operations. TOP movement. Size changes. Overflow/underflow.',
        level: 'Beginner',
        duration: '8 min',
        component: PushPopLesson,
      },
      {
        id: 'traversal',
        number: 9,
        title: 'Stack Traversal and Display',
        summary: 'Walking through the stack from TOP to BOTTOM. Display all elements. Peek operation.',
        level: 'Beginner',
        duration: '7 min',
        component: TraversalLesson,
      },
      {
        id: 'full-implementation',
        number: 10,
        title: 'Complete Stack Implementation in C++, Python and Java',
        summary: 'Full stack implementation in three languages. Node/array structure. All core operations.',
        level: 'Beginner',
        duration: '10 min',
        component: FullImplementationLesson,
      },
    ],
  },
  {
    id: 'algorithms',
    title: 'Section C — Classic Stack Algorithms',
    subtitle: 'Fundamental stack-based algorithms every developer should know.',
    lessons: [
      {
        id: 'balanced-parentheses',
        number: 11,
        title: 'Balanced Parentheses',
        summary: 'Check if a parentheses string is balanced using a stack. Every opening bracket gets a matching closing bracket.',
        level: 'Intermediate',
        duration: '9 min',
        component: BalancedParenthesesLesson,
      },
      {
        id: 'valid-parentheses',
        number: 12,
        title: 'Valid Parentheses',
        summary: 'Validate that a parentheses string is properly nested. Supports (), {}, [].',
        level: 'Intermediate',
        duration: '8 min',
        component: ValidParenthesesLesson,
      },
      {
        id: 'infix-to-postfix',
        number: 13,
        title: 'Infix to Postfix Conversion',
        summary: 'Convert an infix expression (A + B) to postfix (A B +). Operator precedence and associativity.',
        level: 'Intermediate',
        duration: '9 min',
        component: InfixToPostfixLesson,
      },
      {
        id: 'infix-to-prefix',
        number: 14,
        title: 'Infix to Prefix Conversion',
        summary: 'Convert an infix expression to prefix ( + A B). Right-to-left scan with operator stack.',
        level: 'Intermediate',
        duration: '9 min',
        component: InfixToPrefixLesson,
      },
      {
        id: 'postfix-evaluation',
        number: 15,
        title: 'Postfix Expression Evaluation',
        summary: 'Evaluate a postfix (RPN) expression. Operands push; operators pop two and push the result.',
        level: 'Intermediate',
        duration: '8 min',
        component: PostfixEvaluationLesson,
      },
      {
        id: 'prefix-evaluation',
        number: 16,
        title: 'Prefix Expression Evaluation',
        summary: 'Evaluate a prefix expression. Right-to-left scan. Pop two operands, apply operator, push result.',
        level: 'Intermediate',
        duration: '8 min',
        component: PrefixEvaluationLesson,
      },
      {
        id: 'reverse-string',
        number: 17,
        title: 'Reverse a String Using Stack',
        summary: 'Reverse any string using stack push/pop. Demonstrates LIFO behavior for character rearrangement.',
        level: 'Intermediate',
        duration: '7 min',
        component: ReverseStringLesson,
      },
    ],
  },
  {
    id: 'patterns',
    title: 'Section D — Interview Problem-Solving Patterns',
    subtitle: 'Reusable techniques using stacks.',
    lessons: [
      {
        id: 'next-greater',
        number: 18,
        title: 'Next Greater Element',
        summary: 'For each element in an array, find the first greater element to its right using a monotonic stack.',
        level: 'Intermediate',
        duration: '8 min',
        component: NextGreaterLesson,
      },
      {
        id: 'next-smaller',
        number: 19,
        title: 'Next Smaller Element',
        summary: 'For each element, find the first smaller element to its right using a monotonic stack.',
        level: 'Intermediate',
        duration: '8 min',
        component: NextSmallerLesson,
      },
      {
        id: 'stock-span',
        number: 20,
        title: 'Stock Span Problem',
        summary: 'For each day\'s stock price, count how many consecutive days before had a price ≤ current.',
        level: 'Intermediate',
        duration: '8 min',
        component: StockSpanLesson,
      },
      {
        id: 'daily-temperatures',
        number: 21,
        title: 'Daily Temperatures',
        summary: 'Given a list of daily temperatures, return how many days until a warmer temperature.',
        level: 'Intermediate',
        duration: '8 min',
        component: DailyTemperaturesLesson,
      },
      {
        id: 'min-stack',
        number: 22,
        title: 'Min Stack — O(1) Minimum Retrieval',
        summary: 'Design a stack that supports push, pop, top, and getMin in O(1) time.',
        level: 'Intermediate',
        duration: '7 min',
        component: MinStackLesson,
      },
      {
        id: 'largest-rectangle',
        number: 23,
        title: 'Largest Rectangle in Histogram',
        summary: 'Find the largest rectangular area in a histogram using a monotonic stack.',
        level: 'Advanced',
        duration: '9 min',
        component: LargestRectangleLesson,
      },
    ],
  },
  {
    id: 'advanced',
    title: 'Section E — Advanced Stack Applications',
    subtitle: 'Stack-based recursion, backtracking, and monotonic patterns.',
    lessons: [
      {
        id: 'monotonic-stack',
        number: 24,
        title: 'Monotonic Stack',
        summary: 'Increasing and decreasing monotonic stacks. Maintaining stack order. Problem-solving patterns.',
        level: 'Advanced',
        duration: '8 min',
        component: MonotonicStackLesson,
      },
      {
        id: 'recursion-backtracking',
        number: 25,
        title: 'Stack-Based Recursion and Backtracking',
        summary: 'Function call stack. Recursive execution. Stack frames. Recursion vs explicit stack. Simulating recursion using stacks.',
        level: 'Advanced',
        duration: '9 min',
        component: RecursionAndBacktrackingLesson,
      },
    ],
  },
];

export const stackLessons: StackLessonMeta[] = stackCourse.flatMap((section) => section.lessons);

export const lessonById = new Map(stackLessons.map((lesson) => [lesson.id, lesson]));

export const findLessonSection = (lessonId: string): StackCourseSection | undefined =>
  stackCourse.find((section) => section.lessons.some((lesson) => lesson.id === lessonId));