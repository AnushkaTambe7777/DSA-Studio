import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';
import { operationsCode } from '../code';
import {
  buildAddTwoNumbersSteps,
  buildRemoveDuplicatesSteps,
  buildRotateSteps,
  buildSortListSteps,
  buildSwapPairsSteps,
} from '../../../lib/viz/linkedListSteps';

const cards = (items: { title: string; body: string }[]) => (
  <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((item) => (
      <div key={item.title} className="panel-muted rounded-2xl p-4">
        <p className="text-sm font-semibold text-slate-300">{item.title}</p>
        <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
      </div>
    ))}
  </div>
);

export const RemoveDuplicatesLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
    <LinkedListVizPlayer
      title="Remove Duplicates Visualizer"
      description="CURR compares each node with its neighbour. When the values match, the duplicate is skipped by rewiring the link."
      note="A sorted list guarantees duplicates are adjacent, so one pass is enough."
      accent="orange"
      initialValues={[1, 1, 2, 3, 3, 4]}
      inputs={[]}
      buildSteps={(values) => buildRemoveDuplicatesSteps(values)}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Duplicates" title="Removing duplicates from a sorted linked list" />
      {cards([
        { title: 'Adjacent compare', body: 'Compare CURR with CURR.next on every step.' },
        { title: 'Skip duplicate', body: 'When values match, point CURR.next past the duplicate.' },
        { title: 'Keep distinct', body: 'When values differ, keep the node and advance CURR.' },
      ])}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Time', value: 'O(n)', tone: 'blue' },
            { label: 'Space', value: 'O(1)', tone: 'green' },
            { label: 'Requires sorted', value: 'Yes', tone: 'orange' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Remove duplicates in three languages" />
      <CodeTabs
        snippets={operationsCode}
        note="Traverse the list; if current node's value equals next node's next, skip the next node by reassigning current.next."
      />
    </div>
  </AutoSlideDeck>
);

export const SwapPairsLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
    <LinkedListVizPlayer
      title="Swap Pairs Visualizer"
      description="Each iteration swaps an adjacent pair by rerouting three pointers, then jumps two nodes forward."
      note="An odd-length list leaves its final node untouched."
      accent="blue"
      initialValues={[1, 2, 3, 4]}
      inputs={[]}
      buildSteps={(values) => buildSwapPairsSteps(values)}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Swap pairs" title="Swapping nodes in pairs" />
      {cards([
        { title: 'Pair up', body: 'Treat the list as consecutive pairs of nodes.' },
        { title: 'Reroute', body: 'Swap FIRST and SECOND by rewiring the surrounding next pointers.' },
        { title: 'Advance two', body: 'Move to the next pair; a lone tail node is left in place.' },
      ])}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Time', value: 'O(n)', tone: 'blue' },
            { label: 'Space', value: 'O(1)', tone: 'green' },
            { label: 'In-place', value: 'Yes', tone: 'green' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Swap pairs in three languages" />
      <CodeTabs
        snippets={operationsCode}
        note="Swap adjacent nodes by rerouting three pointers: next of prev, curr, and new head."
      />
    </div>
  </AutoSlideDeck>
);

export const RotateListLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
    <LinkedListVizPlayer
      title="Rotate List Visualizer"
      description="Connect TAIL to HEAD, walk to the new tail, then break the link so the list rotates right by k."
      note="Rotating by the list length (or a multiple) leaves the list unchanged."
      accent="orange"
      initialValues={[1, 2, 3, 4, 5]}
      inputs={['value']}
      valueLabel="Rotate by"
      initialValue={2}
      buildSteps={(values, options) => buildRotateSteps(values, options.value)}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Rotate" title="Rotating a linked list to the right" />
      {cards([
        { title: 'Make a cycle', body: 'Connect TAIL.next to HEAD to close the loop temporarily.' },
        { title: 'Find new tail', body: 'Walk length − k steps from HEAD to locate the new tail.' },
        { title: 'Break and return', body: 'Set the new tail next to NULL and return the new head.' },
      ])}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Time', value: 'O(n)', tone: 'blue' },
            { label: 'Space', value: 'O(1)', tone: 'green' },
            { label: 'In-place', value: 'Yes', tone: 'green' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Rotate list in three languages" />
      <CodeTabs
        snippets={operationsCode}
        note="Find the new tail (length - k steps from head), connect original tail to head, return new head."
      />
    </div>
  </AutoSlideDeck>
);

export const SortListLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
    <LinkedListVizPlayer
      title="Merge Sort Visualizer"
      description="The list is split at the middle, each half is sorted, then the sorted halves are merged node by node."
      note="Merge sort suits linked lists because splitting and merging need no extra array."
      accent="green"
      initialValues={[4, 2, 1, 3]}
      inputs={[]}
      buildSteps={(values) => buildSortListSteps(values)}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Sort" title="Sorting a linked list with merge sort" />
      {cards([
        { title: 'Split', body: 'Find the middle and break the list into two halves.' },
        { title: 'Sort halves', body: 'Recursively sort each half; single nodes are already sorted.' },
        { title: 'Merge', body: 'Compare the fronts of both halves and append the smaller node.' },
      ])}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Time', value: 'O(n log n)', tone: 'blue' },
            { label: 'Space', value: 'O(log n)', tone: 'orange' },
            { label: 'Stable', value: 'Yes', tone: 'green' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Sort list in three languages" />
      <CodeTabs
        snippets={operationsCode}
        note="Recursive merge sort: split list into halves, recursively sort, then merge sorted halves."
      />
    </div>
  </AutoSlideDeck>
);

export const AddTwoNumbersLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
    <LinkedListVizPlayer
      title="Add Two Numbers Visualizer"
      description="The input list is split into two digit lists. Corresponding digits are added with a carry and the sum list grows."
      note="When a final carry remains it becomes a new most-significant digit."
      accent="green"
      initialValues={[2, 4, 3, 5, 6, 4]}
      inputs={[]}
      buildSteps={(values) => {
        const midpoint = Math.ceil(values.length / 2);
        return buildAddTwoNumbersSteps(values.slice(0, midpoint), values.slice(midpoint));
      }}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Add" title="Add two numbers represented by linked lists" />
      {cards([
        { title: 'Align digits', body: 'Each list stores one digit per node, least significant first.' },
        { title: 'Add with carry', body: 'Sum corresponding digits plus the carry from the previous step.' },
        { title: 'Write result', body: 'Append sum mod 10 and carry the rest to the next node.' },
      ])}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Time', value: 'O(max(n, m))', tone: 'blue' },
            { label: 'Space', value: 'O(max(n, m))', tone: 'orange' },
            { label: 'In-place', value: 'No', tone: 'orange' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Add two numbers in three languages" />
      <CodeTabs
        snippets={operationsCode}
        note="Traverse both lists, add corresponding values with carry, create new nodes for the result list."
      />
    </div>
  </AutoSlideDeck>
);
