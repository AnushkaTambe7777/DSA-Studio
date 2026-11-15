import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';
import { introCode } from '../code';
import { buildCircularTraversalSteps, buildDoublyTraversalSteps } from '../../../lib/viz/linkedListSteps';

export const DoublyLinkedListLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
    <LinkedListVizPlayer
      title="Doubly Linked List"
      description="Each node stores a prev and a next pointer. The dry run walks forward while showing both link compartments."
      note="Doubly linked lists trade extra memory for bidirectional traversal and O(1) deletion when you hold the node."
      accent="blue"
      initialValues={[10, 20, 30, 40]}
      inputs={[]}
      buildSteps={(values) => buildDoublyTraversalSteps(values)}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Doubly" title="Previous and next pointers" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { title: 'Bidirectional', body: 'Traverse forward via next or backward via prev.' },
          { title: 'Extra pointer', body: 'Each node stores one additional reference (prev).' },
          { title: 'Easier deletion', body: 'Given a node, unlink it in O(1) without finding its predecessor.' },
        ].map((item) => (
          <div key={item.title} className="panel-muted rounded-2xl p-4">
            <p className="text-sm font-semibold text-slate-300">{item.title}</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Pointers per node', value: '2', tone: 'orange' },
            { label: 'Backward traversal', value: 'Yes', tone: 'green' },
            { label: 'Memory overhead', value: 'Higher', tone: 'orange' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Doubly linked list in three languages" />
      <CodeTabs
        snippets={introCode}
        note="A doubly linked list node has both next and prev pointers, allowing bidirectional traversal."
      />
    </div>
  </AutoSlideDeck>
);

export const CircularLinkedListLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Mechanics', 'Code']}>
    <LinkedListVizPlayer
      title="Circular Linked List"
      description="The tail's next pointer wraps back to HEAD. The dry run shows traversal and the wrap-around connection."
      note="Stop when you reach HEAD again — without a NULL terminator, traversal never ends on its own."
      accent="green"
      initialValues={[10, 20, 30, 40]}
      inputs={[]}
      buildSteps={(values) => buildCircularTraversalSteps(values)}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Circular" title="No NULL terminator" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { title: 'Tail → HEAD', body: 'The last node points back to the first node instead of NULL.' },
          { title: 'Continuous loop', body: 'Traversal can cycle forever unless you stop at HEAD.' },
          { title: 'Use cases', body: 'Round-robin scheduling, cyclic buffers, and playlists.' },
        ].map((item) => (
          <div key={item.title} className="panel-muted rounded-2xl p-4">
            <p className="text-sm font-semibold text-slate-300">{item.title}</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Tail next', value: 'HEAD', tone: 'blue' },
            { label: 'Termination', value: 'stop at HEAD', tone: 'orange' },
            { label: 'Cycle', value: 'by design', tone: 'green' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Circular linked list in three languages" />
      <CodeTabs
        snippets={introCode}
        note="In a circular list, the last node's next pointer points back to the head instead of null."
      />
    </div>
  </AutoSlideDeck>
);
