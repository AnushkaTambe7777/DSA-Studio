import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';
import { introCode, operationsCode } from '../code';
import { buildDeletionSteps, buildInsertionSteps, buildSearchSteps, buildTraversalSteps } from '../../../lib/viz/linkedListSteps';

const mechanicsCards = (items: { title: string; cost: string; body: string }[]) => (
  <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((item) => (
      <div key={item.title} className="panel-muted rounded-2xl p-4">
        <p
          className={`text-sm font-semibold ${
            item.cost.includes('O(1)') ? 'text-neon-green' : item.cost.includes('O(n)') ? 'text-neon-blue' : 'text-slate-300'
          }`}
        >
          {item.title}
        </p>
        <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
      </div>
    ))}
  </div>
);

export const InsertionLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
    <LinkedListVizPlayer
      title="Insertion Visualizer"
      description="Choose a value and a position, then watch the new node splice into the list. The dry run shows each pointer reassignment."
      note="Position 0 inserts at the head in O(1). Any other position needs a traversal first."
      accent="green"
      initialValues={[10, 20, 30, 40]}
      inputs={['value', 'position']}
      initialValue={25}
      initialPosition={1}
      buildSteps={(values, options) => buildInsertionSteps(values, options.value, options.position)}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Insertion" title="Inserting into a linked list" />
      {mechanicsCards([
        { title: 'At head', cost: 'O(1)', body: 'Create new node, point to head, return new head.' },
        { title: 'At tail', cost: 'O(n)', body: 'Traverse to last node, set its next to new node.' },
        { title: 'At position', cost: 'O(n)', body: 'Traverse to position, rewire next pointers.' },
      ])}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Insert at head', value: 'O(1)', tone: 'green' },
            { label: 'Insert at tail', value: 'O(n)', tone: 'blue' },
            { label: 'Insert at position', value: 'O(n)', tone: 'orange' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Insertion in three languages" />
      <CodeTabs
        snippets={operationsCode}
        note="Insert at head is O(1) because we only rewire the head pointer. Insert at tail requires traversal."
      />
    </div>
  </AutoSlideDeck>
);

export const DeletionLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
    <LinkedListVizPlayer
      title="Deletion Visualizer"
      description="Pick the position to remove. The dry run highlights the target node, then bypasses it by rewiring PREV.next."
      note="Deleting the head is O(1); every other position requires finding the predecessor first."
      accent="orange"
      initialValues={[10, 20, 30, 40]}
      inputs={['position']}
      initialPosition={1}
      buildSteps={(values, options) => buildDeletionSteps(values, options.position)}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Deletion" title="Deleting from a linked list" />
      {mechanicsCards([
        { title: 'Delete at head', cost: 'O(1)', body: 'Return head.next, old head becomes unreferenced.' },
        { title: 'Delete at tail', cost: 'O(n)', body: 'Traverse to second-to-last node, set its next to null.' },
        { title: 'Delete at position', cost: 'O(n)', body: 'Traverse to node before target, rewire next pointer.' },
      ])}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Delete at head', value: 'O(1)', tone: 'green' },
            { label: 'Delete at tail', value: 'O(n)', tone: 'blue' },
            { label: 'Delete at position', value: 'O(n)', tone: 'orange' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Deletion in three languages" />
      <CodeTabs
        snippets={operationsCode}
        note="Delete at head reassigns the head pointer; deletion elsewhere requires tracking the previous node."
      />
    </div>
  </AutoSlideDeck>
);

export const SearchingLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
    <LinkedListVizPlayer
      title="Search Visualizer"
      description="Set a target value and watch CURRENT scan node by node. The dry run shows each comparison until the target is found or the list ends."
      note="Try a value that is not in the list to see the full not-found path."
      accent="blue"
      initialValues={[5, 15, 25, 35]}
      inputs={['target']}
      initialTarget={25}
      buildSteps={(values, options) => buildSearchSteps(values, options.target)}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Searching" title="Searching in a linked list" />
      {mechanicsCards([
        { title: 'Linear search', cost: 'O(n)', body: 'Traverse each node until the target value is found or list ends.' },
        { title: 'No random access', cost: '—', body: 'Cannot jump to an index; every step follows a pointer.' },
      ])}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Search', value: 'O(n)', tone: 'blue' },
            { label: 'Best case', value: 'O(1)', tone: 'green' },
            { label: 'No random access', value: 'Required', tone: 'orange' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Search in three languages" />
      <CodeTabs
        snippets={operationsCode}
        note="Search traverses the list linearly; worst-case visits every node once."
      />
    </div>
  </AutoSlideDeck>
);

export const UpdatingLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
    <LinkedListVizPlayer
      title="Update Visualizer"
      description="Watch CURRENT locate each node. Updating a value never changes the links, so the structure stays intact."
      note="Finding the node is O(n); the overwrite itself is O(1) once located."
      accent="green"
      initialValues={[42, 87, 13]}
      inputs={[]}
      buildSteps={(values) => buildTraversalSteps(values)}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Updating" title="Updating node values" />
      {mechanicsCards([
        { title: 'Update value', cost: 'O(1)', body: 'Find the node, overwrite its value field. Pointers remain unchanged.' },
        { title: 'No structural change', cost: '—', body: 'Updating value does not affect list structure or pointer layout.' },
      ])}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Update value', value: 'O(1)', tone: 'green' },
            { label: 'Traversal', value: 'O(n)', tone: 'blue' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Update in three languages" />
      <CodeTabs
        snippets={operationsCode}
        note="Finding the node is O(n) in the worst case; the update itself is O(1) once the node is located."
      />
    </div>
  </AutoSlideDeck>
);

export const LengthCountingLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
    <LinkedListVizPlayer
      title="Length Visualizer"
      description="CURRENT walks from HEAD to NULL while a counter increments once per node. The dry run tracks the visited count."
      note="Unlike arrays, a linked list stores no length field, so every count requires a full traversal."
      accent="blue"
      initialValues={[1, 2, 3, 4, 5]}
      inputs={[]}
      buildSteps={(values) => buildTraversalSteps(values)}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Length" title="Counting nodes in a linked list" />
      {mechanicsCards([
        { title: 'Traverse and count', cost: 'O(n)', body: 'Start at HEAD, increment counter for each node, stop at null.' },
        { title: 'No O(1) length', cost: '—', body: 'Unlike arrays, linked lists store no length field; every count requires traversal.' },
      ])}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Length', value: 'O(n)', tone: 'blue' },
            { label: 'No stored length', value: 'Required', tone: 'orange' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Length in three languages" />
      <CodeTabs
        snippets={operationsCode}
        note="Length requires a single traversal; each step follows the next pointer and increments a counter."
      />
    </div>
  </AutoSlideDeck>
);

export const ImplementationLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
    <LinkedListVizPlayer
      title="Implementation Walkthrough"
      description="See the node structure in action: each node stores a value and a next pointer, linked from HEAD to NULL."
      note="The node structure is identical across languages: a value field and a next pointer."
      accent="green"
      initialValues={[1, 2, 3, 4]}
      inputs={[]}
      buildSteps={(values) => buildTraversalSteps(values)}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Implementation" title="Full linked list implementation" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { title: 'Node structure', body: 'Define ListNode with value and next pointer.' },
          { title: 'Insert at head', body: 'Create new node, point to head, return new head.' },
          { title: 'Insert at tail', body: 'Traverse to last node, set its next to new node.' },
          { title: 'Search', body: 'Traverse list, compare each value with target.' },
          { title: 'Delete at head', body: 'Return head.next, discard old head.' },
          { title: 'Get length', body: 'Traverse and increment counter per node.' },
        ].map((item) => (
          <div key={item.title} className="panel-muted rounded-2xl p-4">
            <p className="text-sm font-semibold text-slate-300">{item.title}</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code snippets" title="C++ / Python / Java" />
      <CodeTabs
        snippets={introCode}
        note="The node structure is consistent across all three languages: value and next pointer."
      />
    </div>
  </AutoSlideDeck>
);
