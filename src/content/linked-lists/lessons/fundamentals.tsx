import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { Formula, PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';
import { introCode, memoryCode, operationsCode } from '../code';
import { buildTraversalSteps } from '../../../lib/viz/linkedListSteps';
import GrowthChart from '../../../components/viz/GrowthChart';

const cards = (items: { title: string; body: string; tone?: string }[]) => (
  <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((item) => (
      <div key={item.title} className="panel-muted rounded-2xl p-4">
        <p className={`text-sm font-semibold ${item.tone ?? 'text-slate-300'}`}>{item.title}</p>
        <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
      </div>
    ))}
  </div>
);

export const IntroductionLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Concept', 'Code']}>
    <LinkedListVizPlayer
      title="Linked List Visualizer"
      description="A linked list stores each value inside a node. Every node holds data and a next pointer that links to the following node until NULL."
      note="Unlike arrays, nodes do not sit in contiguous memory — each node points to the next."
      accent="blue"
      initialValues={[10, 20, 30, 40]}
      inputs={[]}
      buildSteps={(values) => buildTraversalSteps(values)}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Concept" title="What is a linked list?" />
      <p className="subtle-text mt-2 text-sm leading-7">
        A <strong className="text-white">linked list</strong> is a linear data structure where each element (node)
        contains data and a reference (pointer) to the next node. The list starts at <strong className="text-neon-blue">HEAD</strong> and
        ends when a node points to <strong className="text-slate-300">NULL</strong>.
      </p>
      {cards([
        { title: 'Non-contiguous', body: 'Nodes can live anywhere in memory; pointers connect them.', tone: 'text-neon-blue' },
        { title: 'Dynamic size', body: 'Nodes are allocated as needed — no fixed capacity.', tone: 'text-neon-green' },
        { title: 'Sequential access', body: 'Reach node i by following i pointers from HEAD.', tone: 'text-neon-orange' },
      ])}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Access', value: 'O(n)', tone: 'orange' },
            { label: 'Insert at head', value: 'O(1)', tone: 'green' },
            { label: 'Memory', value: 'non-contiguous', tone: 'blue' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Node structure in three languages" />
      <CodeTabs
        snippets={introCode}
        note="Each node stores a value and a next pointer. HEAD references the first node."
      />
    </div>
  </AutoSlideDeck>
);

export const NodesPointersLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
    <LinkedListVizPlayer
      title="Nodes and Pointers"
      description="Each node box shows its value and next-pointer compartment. HEAD, CURRENT and other labels track which pointers reference each node."
      note="The • in the next compartment means the pointer links to the following node; NULL means the end."
      accent="green"
      initialValues={[10, 20, 30]}
      inputs={[]}
      buildSteps={(values) => buildTraversalSteps(values)}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Mechanics" title="Nodes, pointers and references" />
      {cards([
        { title: 'Data', body: 'The value stored in the node (e.g. an integer or object).', tone: 'text-neon-blue' },
        { title: 'Next pointer', body: 'A reference to the next node, or NULL if this is the tail.', tone: 'text-neon-green' },
        { title: 'HEAD', body: 'A pointer to the first node — the entry point of the list.', tone: 'text-neon-orange' },
        { title: 'TAIL', body: 'The last node whose next pointer is NULL (in a singly list).', tone: 'text-neon-blue' },
      ])}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Node fields', value: 'value + next', tone: 'blue' },
            { label: 'HEAD', value: 'first node', tone: 'green' },
            { label: 'TAIL next', value: 'NULL', tone: 'orange' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Nodes and pointers in three languages" />
      <CodeTabs
        snippets={operationsCode}
        note="A linked list node contains data and a pointer to the next node. The last node's pointer is null."
      />
    </div>
  </AutoSlideDeck>
);

export const MemoryLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Memory', 'Code']}>
    <LinkedListVizPlayer
      title="Memory Representation"
      description="Each node is allocated separately and may live at a different memory address. The next pointer stores the address of the following node."
      note="Addresses shown under nodes illustrate non-contiguous storage — unlike arrays, nodes are scattered in memory."
      accent="orange"
      initialValues={[10, 20, 30, 40]}
      inputs={[]}
      buildSteps={(values) => buildTraversalSteps(values)}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Memory" title="Non-contiguous allocation" />
      <p className="subtle-text mt-2 text-sm leading-7">
        Arrays store elements in one contiguous block, so the CPU can compute <code className="text-neon-green">base + i × size</code>.
        Linked lists cannot — each node is allocated dynamically and connected by stored addresses.
      </p>
      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {[
          { label: 'Array', value: 'contiguous block' },
          { label: 'Linked list', value: 'scattered nodes' },
          { label: 'Connection', value: 'next address' },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-white/8 bg-white/[0.03] p-3">
            <p className="text-[9px] uppercase tracking-[0.18em] text-slate-500">{item.label}</p>
            <p className="mt-1 font-mono text-xs text-slate-200">{item.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <Formula caption="A linked list follows pointers instead of computing offsets.">
          current = current.next
        </Formula>
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Memory and pointers in practice" />
      <CodeTabs
        snippets={memoryCode}
        note="Each node has its own address. Traversal follows stored references rather than index arithmetic."
      />
    </div>
  </AutoSlideDeck>
);

export const TypesLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Types', 'Comparison']}>
    <LinkedListVizPlayer
      title="Singly Linked List"
      description="In a singly linked list each node stores one next pointer. Traversal moves forward only, from HEAD to NULL."
      note="Doubly lists add a prev pointer for backward traversal; circular lists connect the tail back to HEAD."
      accent="blue"
      initialValues={[10, 20, 30, 40]}
      inputs={[]}
      buildSteps={(values) => buildTraversalSteps(values)}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Types" title="Types of linked lists" />
      {cards([
        { title: 'Singly', body: 'Each node has data and next. Forward traversal only.', tone: 'text-neon-blue' },
        { title: 'Doubly', body: 'Each node has prev and next. Traverse both directions.', tone: 'text-neon-green' },
        { title: 'Circular singly', body: 'Tail next points back to HEAD — no NULL terminator.', tone: 'text-neon-orange' },
        { title: 'Circular doubly', body: 'Doubly linked with HEAD.prev = tail and tail.next = HEAD.', tone: 'text-neon-blue' },
      ])}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Singly', value: '1 pointer/node', tone: 'blue' },
            { label: 'Doubly', value: '2 pointers/node', tone: 'green' },
            { label: 'Circular', value: 'tail → HEAD', tone: 'orange' },
          ]}
        />
      </div>
    </section>
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Comparison" title="When to use each type" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {[
          { title: 'Singly', body: 'Simple stacks, queues, and forward-only traversals.' },
          { title: 'Doubly', body: 'LRU caches, deques, and undo/redo where backtracking is needed.' },
          { title: 'Circular', body: 'Round-robin scheduling and cyclic buffers.' },
        ].map((item) => (
          <div key={item.title} className="panel-muted rounded-2xl p-4">
            <p className="text-sm font-semibold text-slate-200">{item.title}</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  </AutoSlideDeck>
);

export const TraversalLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
    <LinkedListVizPlayer
      title="Traversal Visualizer"
      description="CURRENT starts at HEAD and follows each next pointer until it reaches NULL. The dry run shows every node visit."
      note="Random access is O(n) because there is no index arithmetic — you must walk the chain."
      accent="blue"
      initialValues={[10, 20, 30, 40]}
      inputs={[]}
      buildSteps={(values) => buildTraversalSteps(values)}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Traversal" title="Moving through nodes" />
      {cards([
        { title: 'Start at HEAD', body: 'CURRENT points to the first node.', tone: 'text-neon-blue' },
        { title: 'Follow next', body: 'Set CURRENT = CURRENT.next to advance one node.', tone: 'text-neon-green' },
        { title: 'Stop at NULL', body: 'When CURRENT becomes NULL, every node has been visited.', tone: 'text-neon-orange' },
      ])}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Traversal', value: 'O(n)', tone: 'blue' },
            { label: 'Access by index', value: 'O(n)', tone: 'orange' },
            { label: 'Random access', value: 'No', tone: 'orange' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Traversal in three languages" />
      <CodeTabs
        snippets={operationsCode}
        note="Traversal follows each node's next pointer from HEAD until null is reached."
      />
    </div>
  </AutoSlideDeck>
);

export const OperationsLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Costs', 'Code']}>
    <LinkedListVizPlayer
      title="Operations Walkthrough"
      description="Watch traversal in action — the foundation for search, insert-at-tail, delete-at-position and length counting."
      note="Head operations are O(1); any operation that needs a position is O(n)."
      accent="green"
      initialValues={[10, 20, 30, 40]}
      inputs={[]}
      buildSteps={(values) => buildTraversalSteps(values)}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Costs" title="Linked list operations at a glance" />
      {cards([
        { title: 'Access by index', body: 'Walk from HEAD — O(n).', tone: 'text-neon-orange' },
        { title: 'Insert at head', body: 'Rewire HEAD only — O(1).', tone: 'text-neon-green' },
        { title: 'Insert/delete middle', body: 'Find predecessor, rewire — O(n).', tone: 'text-neon-blue' },
        { title: 'Search', body: 'Scan until found — O(n).', tone: 'text-neon-blue' },
        { title: 'Traversal', body: 'Visit every node once — O(n).', tone: 'text-neon-blue' },
      ])}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Insert head', value: 'O(1)', tone: 'green' },
            { label: 'Search', value: 'O(n)', tone: 'blue' },
            { label: 'Random access', value: 'O(n)', tone: 'orange' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Core operations in three languages" />
      <CodeTabs
        snippets={operationsCode}
        note="Head insertion/deletion is constant time; position-based operations require traversal."
      />
    </div>
  </AutoSlideDeck>
);

export const ComplexityLesson: React.FC = () => (
  <AutoSlideDeck labels={['Growth', 'Costs', 'Comparison']}>
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Growth" title="Compare the curves" />
      <div className="mt-4">
        <GrowthChart />
      </div>
      <p className="subtle-text mt-3 text-xs leading-5">
        Linked list access and search grow linearly with n; only head pointer updates stay constant.
      </p>
    </section>

    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Costs" title="Linked list operations at a glance" />
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Access', value: 'O(n)', tone: 'orange' },
            { label: 'Search', value: 'O(n)', tone: 'blue' },
            { label: 'Insert head', value: 'O(1)', tone: 'green' },
            { label: 'Insert/delete middle', value: 'O(n)', tone: 'blue' },
            { label: 'Space per node', value: 'data + pointer', tone: 'orange' },
          ]}
        />
      </div>
      <p className="subtle-text mt-4 text-xs leading-5">
        Any operation that needs a specific position must traverse from HEAD, so the work grows with n.
      </p>
    </section>

    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Comparison" title="Array vs linked list" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {[
          { title: 'Array access', body: 'O(1) via index arithmetic on contiguous memory.' },
          { title: 'List access', body: 'O(n) by following next pointers from HEAD.' },
          { title: 'Array insert middle', body: 'O(n) because elements must shift.' },
          { title: 'List insert middle', body: 'O(1) once the predecessor is known; O(n) to find it.' },
        ].map((item) => (
          <div key={item.title} className="panel-muted rounded-2xl p-4">
            <p className="text-sm font-semibold text-slate-200">{item.title}</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  </AutoSlideDeck>
);
