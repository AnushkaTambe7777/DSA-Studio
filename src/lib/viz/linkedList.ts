/**
 * Linked List Visualization Data Structures
 * 
 * This module provides type definitions and step generators for linked list
 * visualization data. The visualization components (IterationLinkedList, etc.)
 * will consume these plain data structures to render linked list operations.
 * 
 * Note: Integration with VizStep/VizPointer is handled separately in the
 * DetailedVizOverlay and iteration components.
 */

// ---------- Node Representation ----------

/**
 * Represents a single node in a linked list visualization.
 * - id: unique identifier for the node
 * - value: the data stored in the node
 * - address: memory address (optional, for non-contiguous representation)
 * - nextAddress: address of the next node (null for tail, "HEAD" for circular)
 * - prevAddress: address of the previous node (for doubly linked lists)
 * - state: visual state (active, compare, swap, etc.)
 * - pointers: additional pointer labels (e.g., "HEAD", "CURR", "SLOW", "FAST")
 */
export interface LLNode {
  id: string;
  value: number | string;
  address?: string;
  nextAddress?: string | null;
  prevAddress?: string | null;
  state?: string;
  pointers?: string[];
}

/**
 * Represents the type of linked list for visualization purposes.
 */
export type ListType = 'singly' | 'doubly' | 'circular';

/**
 * Represents a step in a linked list visualization.
 * - nodes: the linked list nodes visible in this step
 * - listType: type of linked list (singly, doubly, circular)
 * - message: brief description of the step
 * - pointers: highlighted pointers (e.g., "HEAD", "CURR", "SLOW", "FAST")
 */
export interface LinkedListStep {
  nodes: LLNode[];
  listType: ListType;
  message: string;
  pointers: { label: string; tone: string }[];
}

// ---------- Node Creation ----------

/**
 * Creates a single linked list node with the given properties.
 */
export function createLLNode(
  id: string,
  value: number | string,
  address?: string,
  nextAddress?: string | null,
  prevAddress?: string | null,
  state?: string,
  pointers?: string[]
): LLNode {
  return {
    id,
    value,
    address,
    nextAddress: nextAddress ?? null,
    prevAddress: prevAddress ?? null,
    state,
    pointers: pointers ?? [],
  };
}

/**
 * Creates a linked list step with a single node.
 * - listType: type of linked list
 * - node: the node to display
 * - message: description of the step
 */
export function createSingleNodeStep(
  listType: ListType,
  node: LLNode,
  message: string
): LinkedListStep {
  return {
    nodes: [node],
    listType,
    message,
    pointers: [],
  };
}

/**
 * Creates a step showing two adjacent nodes (e.g., during traversal or pointer reassignment).
 * - leftNode: the left node (before the change)
 * - rightNode: the right node (after the change or being modified)
 * - message: description of the step
 */
export function createAdjacentNodesStep(
  leftNode: LLNode,
  rightNode: LLNode,
  message: string
): LinkedListStep {
  return {
    nodes: [leftNode, rightNode],
    listType: 'singly',
    message,
    pointers: [],
  };
}

/**
 * Creates a step for linked list traversal, showing the current node.
 * - currentNode: the node being visited
 * - message: description of the traversal step
 */
export function createTraversalStep(
  currentNode: LLNode,
  message: string
): LinkedListStep {
  return {
    nodes: [currentNode],
    listType: 'singly',
    message,
    pointers: [],
  };
}

/**
 * Creates a step for linked list reversal, showing previous/current/next pointers.
 * - prevNode: the previously processed node
 * - currNode: the current node being reversed
 * - nextNode: the next node in the original list
 * - message: description of the reversal step
 */
export function createReversalStep(
  prevNode: LLNode,
  currNode: LLNode,
  nextNode: LLNode,
  message: string
): LinkedListStep {
  return {
    nodes: [prevNode, currNode, nextNode],
    listType: 'singly',
    message,
    pointers: [
      { label: 'PREV', tone: 'orange' },
      { label: 'CURR', tone: 'blue' },
      { label: 'NEXT', tone: 'green' },
    ],
  };
}

/**
 * Creates a step for cycle detection using Floyd's tortoise/hare algorithm.
 * - slowNode: the slow pointer (moves 1 step)
 * - fastNode: the fast pointer (moves 2 steps)
 * - message: description of the detection state
 */
export function createCycleDetectionStep(
  slowNode: LLNode,
  fastNode: LLNode,
  message: string
): LinkedListStep {
  return {
    nodes: [slowNode, fastNode],
    listType: 'singly',
    message,
    pointers: [{ label: 'SLOW', tone: 'blue' }, { label: 'FAST', tone: 'orange' }],
  };
}

/** Emits a step for merging two sorted linked lists. */
export function createMergeStep(
  leftNode: LLNode,
  rightNode: LLNode,
  mergedNode: LLNode,
  message: string
): LinkedListStep {
  return {
    nodes: [leftNode, rightNode, mergedNode],
    listType: 'singly',
    message,
    pointers: [{ label: 'LEFT', tone: 'blue' }, { label: 'RIGHT', tone: 'green' }, { label: 'MERGED', tone: 'blue' }],
  };
}

/** Emits a step for palindrome checking, showing the middle and reversed half. */
export function createPalindromeStep(
  middleNode: LLNode,
  reversedHead: LLNode,
  message: string
): LinkedListStep {
  return {
    nodes: [middleNode, reversedHead],
    listType: 'singly',
    message,
    pointers: [{ label: 'MID', tone: 'orange' }, { label: 'REV', tone: 'blue' }],
  };
}

/** Emits a step for finding the Nth node from the end. */
export function createNthFromEndStep(
  leadNode: LLNode,
  trailNode: LLNode,
  message: string
): LinkedListStep {
  return {
    nodes: [leadNode, trailNode],
    listType: 'singly',
    message,
    pointers: [{ label: 'LEAD', tone: 'blue' }, { label: 'TRAIL', tone: 'orange' }],
  };
}

/** Emits a step for cycle removal. */
export function createRemoveCycleStep(
  cycleEntry: LLNode,
  prevNode: LLNode,
  message: string
): LinkedListStep {
  return {
    nodes: [cycleEntry, prevNode],
    listType: 'singly',
    message,
    pointers: [{ label: 'CYCLE', tone: 'red' }, { label: 'PREV', tone: 'orange' }],
  };
}

/** Emits a step for adding two numbers represented by linked lists. */
export function createAddTwoNumbersStep(
  l1Node: LLNode,
  l2Node: LLNode,
  carryNode: LLNode,
  sumNode: LLNode,
  message: string
): LinkedListStep {
  return {
    nodes: [l1Node, l2Node, carryNode, sumNode],
    listType: 'singly',
    message,
    pointers: [
      { label: 'L1', tone: 'blue' },
      { label: 'L2', tone: 'green' },
      { label: 'CARRY', tone: 'orange' },
      { label: 'SUM', tone: 'green' },
    ],
  };
}

// ---------- Foundational Lessons Builders ----------

/** Emits a step for the "Introduction to Linked Lists" lesson. */
export function introLinkedListStep(message: string): LinkedListStep {
  const node = createLLNode('node-0', 0);
  return createSingleNodeStep('singly', node, message);
}

/** Emits a step for the "Nodes, Pointers and References" lesson. */
export function nodesPointersStep(message: string): LinkedListStep {
  const node = createLLNode('node-0', 42, undefined, 'node-1', null, undefined, ['NEXT']);
  return createSingleNodeStep('singly', node, message);
}

/** Emits a step for the "Memory Representation" lesson. */
export function memoryRepresentationStep(message: string): LinkedListStep {
  const node = createLLNode('node-0', 1);
  return createSingleNodeStep('singly', node, message);
}

/** Emits a step for the "Types of Linked Lists" lesson. */
export function typesLessonStep(message: string): LinkedListStep {
  const node = createLLNode('node-0', 0);
  return createSingleNodeStep('singly', node, message);
}

/** Emits a step for the "Traversal and Access" lesson. */
export function traversalStepLL(message: string): LinkedListStep {
  const node = createLLNode('node-0', 1);
  return createSingleNodeStep('singly', node, message);
}

/** Emits a step for the "Insertion Operations" lesson. */
export function insertionBuilder(
  targetNode: LLNode,
  newNode: LLNode,
  message?: string
): LinkedListStep {
  return createAdjacentNodesStep(targetNode, newNode, message ?? '');
}

/** Emits a step for the "Deletion Operations" lesson. */
export function deletionBuilder(
  targetNode: LLNode,
  newHead: LLNode | null,
  message?: string
): LinkedListStep {
  const dummyNode = createLLNode('dummy', 0);
  return createAdjacentNodesStep(targetNode, newHead ?? dummyNode, message ?? '');
}

/** Emits a step for the "Searching in a Linked List" lesson. */
export function searchingBuilder(currentNode: LLNode, message?: string): LinkedListStep {
  return createTraversalStep(currentNode, message ?? '');
}

/** Emits a step for the "Length and Counting Nodes" lesson. */
export function lengthBuilder(message?: string): LinkedListStep {
  const node = createLLNode('node-0', 1);
  return createSingleNodeStep('singly', node, message ?? '');
}

/** Emits a step for the "Linked List Implementation" lesson. */
export function implementationBuilder(message?: string): LinkedListStep {
  const node = createLLNode('node-0', 0);
  return createSingleNodeStep('singly', node, message ?? '');
}

// ---------- Algorithm Builders ----------

export function reversalBuilder(
  prevNode: LLNode,
  currNode: LLNode,
  nextNode: LLNode
): LinkedListStep {
  return createReversalStep(prevNode, currNode, nextNode, 'Reversing links step');
}

export function cycleDetectionBuilder(
  slowNode: LLNode,
  fastNode: LLNode
): LinkedListStep {
  return createCycleDetectionStep(slowNode, fastNode, "Floyd's cycle detection");
}

export function mergeBuilder(
  leftNode: LLNode,
  rightNode: LLNode,
  mergedNode: LLNode
): LinkedListStep {
  return createMergeStep(leftNode, rightNode, mergedNode, 'Merging sorted lists');
}

export function palindromeBuilder(
  middleNode: LLNode,
  reversedHead: LLNode
): LinkedListStep {
  return createPalindromeStep(middleNode, reversedHead, 'Palindrome check');
}

export function nthFromEndBuilder(
  leadNode: LLNode,
  trailNode: LLNode
): LinkedListStep {
  return createNthFromEndStep(leadNode, trailNode, 'Nth from end');
}

export function removeCycleBuilder(
  cycleEntry: LLNode,
  prevNode: LLNode
): LinkedListStep {
  return createRemoveCycleStep(cycleEntry, prevNode, 'Removing cycle');
}

export function addTwoNumbersBuilder(
  l1Node: LLNode,
  l2Node: LLNode,
  carryNode: LLNode,
  sumNode: LLNode
): LinkedListStep {
  return createAddTwoNumbersStep(l1Node, l2Node, carryNode, sumNode, 'Adding two numbers');
}

