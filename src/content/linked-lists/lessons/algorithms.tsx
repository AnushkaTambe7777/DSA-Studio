import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';
import { operationsCode } from '../code';
import {
  buildCycleDetectionSteps,
  buildMergeSteps,
  buildMiddleNodeSteps,
  buildNthFromEndSteps,
  buildPalindromeSteps,
  buildRemoveCycleSteps,
  buildReversalSteps,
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

export const ReverseLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
    <LinkedListVizPlayer
      title="Reversal Visualizer"
      description="Watch PREV, CURR and NEXT rewire each link. The dry run reverses one node per iteration until the old tail becomes HEAD."
      note="Reversal is in-place: no second list is allocated, only three pointers move."
      accent="orange"
      initialValues={[1, 2, 3, 4]}
      inputs={[]}
      buildSteps={(values) => buildReversalSteps(values)}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Reversal" title="Reversing a linked list" />
      {cards([
        { title: 'Three pointers', body: 'Use PREV, CURR, NEXT. Advance CURR, rewire its next to PREV.' },
        { title: 'In-place', body: 'No new list allocated; pointers are rewritten.' },
        { title: 'Edge cases', body: 'Handle null head and single-node list.' },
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
      <SectionHeading kicker="Code" title="Reverse in three languages" />
      <CodeTabs
        snippets={operationsCode}
        note="Iterative reversal uses three pointers; each node's next pointer is rewired once."
      />
    </div>
  </AutoSlideDeck>
);

export const MiddleNodeLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
    <LinkedListVizPlayer
      title="Middle Node Visualizer"
      description="SLOW moves one step while FAST moves two. When FAST hits the end, SLOW is standing on the middle node."
      note="No length pass is needed — the answer arrives in a single traversal."
      accent="blue"
      initialValues={[1, 2, 3, 4, 5]}
      inputs={[]}
      buildSteps={(values) => buildMiddleNodeSteps(values)}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Middle" title="Finding the middle node" />
      {cards([
        { title: 'Slow and fast', body: 'SLOW advances one node per step, FAST advances two.' },
        { title: 'Termination', body: 'When FAST reaches the end, SLOW is at the middle.' },
        { title: 'Even length', body: 'FAST stops on the last node; SLOW lands on the upper middle.' },
      ])}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Time', value: 'O(n)', tone: 'blue' },
            { label: 'Space', value: 'O(1)', tone: 'green' },
            { label: 'Passes', value: '1', tone: 'green' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Middle node in three languages" />
      <CodeTabs
        snippets={operationsCode}
        note="Slow moves 1 step, fast moves 2 steps. When fast reaches end, slow is at middle."
      />
    </div>
  </AutoSlideDeck>
);

export const NthFromEndLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
    <LinkedListVizPlayer
      title="Nth From End Visualizer"
      description="LEAD walks N steps ahead, then LEAD and TRAIL move together. When LEAD hits the end, TRAIL is the answer."
      note="Change N to see the gap widen or shrink before the joint walk begins."
      accent="orange"
      initialValues={[1, 2, 3, 4, 5]}
      inputs={['value']}
      valueLabel="N from end"
      initialValue={2}
      buildSteps={(values, options) => buildNthFromEndSteps(values, options.value)}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Nth from end" title="Nth node from the end" />
      {cards([
        { title: 'Fixed gap', body: 'LEAD starts N nodes ahead of TRAIL and never falls behind.' },
        { title: 'Joint walk', body: 'Both pointers advance together until LEAD reaches the end.' },
        { title: 'Single pass', body: 'No length calculation and no second traversal.' },
      ])}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Time', value: 'O(n)', tone: 'blue' },
            { label: 'Space', value: 'O(1)', tone: 'green' },
            { label: 'Passes', value: '1', tone: 'green' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Nth from end in three languages" />
      <CodeTabs
        snippets={operationsCode}
        note="Lead starts n steps ahead of trail. When lead reaches end, trail is at nth from end."
      />
    </div>
  </AutoSlideDeck>
);

export const CycleDetectionLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
    <LinkedListVizPlayer
      title="Cycle Detection Visualizer"
      description="On a circular list, SLOW moves one step and FAST moves two. If a cycle exists they must eventually meet."
      note="The last node points back to HEAD, so FAST laps SLOW instead of reaching NULL."
      accent="blue"
      initialValues={[1, 2, 3, 4, 5]}
      inputs={[]}
      buildSteps={(values) => buildCycleDetectionSteps(values)}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Cycle detection" title="Floyd's cycle-detection algorithm" />
      {cards([
        { title: 'Two speeds', body: 'SLOW advances one node, FAST advances two nodes per move.' },
        { title: 'Must meet', body: 'Inside a cycle the gap shrinks by one each move, so they meet.' },
        { title: 'No cycle', body: 'On a linear list FAST reaches NULL and the scan stops.' },
      ])}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Time', value: 'O(n)', tone: 'blue' },
            { label: 'Space', value: 'O(1)', tone: 'green' },
            { label: 'Algorithm', value: "Floyd's", tone: 'orange' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Cycle detection in three languages" />
      <CodeTabs
        snippets={operationsCode}
        note="Slow moves 1 step, fast moves 2 steps. If there's a cycle, they eventually meet."
      />
    </div>
  </AutoSlideDeck>
);

export const RemoveCycleLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
    <LinkedListVizPlayer
      title="Cycle Removal Visualizer"
      description="Detect the cycle with Floyd's pointers, find the entry node, then break the link that closes the loop."
      note="After detection, one pointer resets to HEAD and both move one step to locate the entry."
      accent="orange"
      initialValues={[1, 2, 3, 4, 5]}
      inputs={[]}
      buildSteps={(values) => buildRemoveCycleSteps(values)}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Remove cycle" title="Detecting and removing a cycle" />
      {cards([
        { title: 'Detect', body: "Use Floyd's algorithm to confirm the cycle and find the meeting point." },
        { title: 'Find entry', body: 'Reset one pointer to HEAD; both move one step until they meet.' },
        { title: 'Break link', body: 'Set the last node next to NULL to make the list linear.' },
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
      <SectionHeading kicker="Code" title="Remove cycle in three languages" />
      <CodeTabs
        snippets={operationsCode}
        note="Use Floyd's algorithm to detect, then find the cycle start and break the link."
      />
    </div>
  </AutoSlideDeck>
);

export const MergeSortedLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
    <LinkedListVizPlayer
      title="Merge Visualizer"
      description="The input list is split into two sorted halves. LEFT and RIGHT are compared, and the smaller node is appended to the merged list."
      note="Each iteration appends exactly one node, so the merged list grows from left to right."
      accent="green"
      initialValues={[1, 2, 3, 4, 5, 6]}
      inputs={[]}
      buildSteps={(values) => {
        const midpoint = Math.ceil(values.length / 2);
        const left = [...values.slice(0, midpoint)].sort((a, b) => a - b);
        const right = [...values.slice(midpoint)].sort((a, b) => a - b);
        return buildMergeSteps(left, right);
      }}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Merge" title="Merging two sorted linked lists" />
      {cards([
        { title: 'Compare heads', body: 'Read the front node of each list and pick the smaller value.' },
        { title: 'Append', body: 'Link the chosen node onto the merged list and advance that pointer.' },
        { title: 'Drain', body: 'When one list empties, attach the remainder of the other list.' },
      ])}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Time', value: 'O(n + m)', tone: 'blue' },
            { label: 'Space', value: 'O(1)', tone: 'green' },
            { label: 'Stable', value: 'Yes', tone: 'green' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Merge in three languages" />
      <CodeTabs
        snippets={operationsCode}
        note="Compare node values, connect the smaller node, advance its pointer, repeat."
      />
    </div>
  </AutoSlideDeck>
);

export const PalindromeLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
    <LinkedListVizPlayer
      title="Palindrome Visualizer"
      description="Find the middle with SLOW and FAST, reverse the second half, then compare the two halves node by node."
      note="A palindrome list reads the same from HEAD forwards and from the middle backwards."
      accent="green"
      initialValues={[1, 2, 3, 2, 1]}
      inputs={[]}
      buildSteps={(values) => buildPalindromeSteps(values)}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Palindrome" title="Palindrome linked list" />
      {cards([
        { title: 'Find middle', body: 'SLOW and FAST locate the midpoint in one pass.' },
        { title: 'Reverse half', body: 'Reverse the second half so it can be compared backwards.' },
        { title: 'Compare', body: 'Walk both halves together; every pair must match.' },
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
      <SectionHeading kicker="Code" title="Palindrome check in three languages" />
      <CodeTabs
        snippets={operationsCode}
        note="Find middle with slow/fast pointer, reverse second half, compare corresponding nodes."
      />
    </div>
  </AutoSlideDeck>
);
