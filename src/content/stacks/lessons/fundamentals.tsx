import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import LinkedListVizPlayer from '../../../components/viz/LinkedListVizPlayer';
import CodeTabs from '../../../components/CodeTabs';
import { PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';

export const IntroductionLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'Concept', 'Code']}>
    <LinkedListVizPlayer
      title="Stack Introduction"
      description="A stack is a LIFO (Last In, First Out) data structure. Elements enter and leave only from the TOP."
      note="Think of a stack of plates - you add to the top and take from the top."
      accent="blue"
      buildSteps={() => [
        {
          nodes: [
            { id: 'n0', value: 'Stack', address: '0x1000', state: 'default', pointers: ['TOP'] },
          ],
          listType: 'singly' as const,
          message: 'A stack is a linear data structure that follows LIFO (Last In, First Out). The operation pointer is TOP.',
          stats: [{ label: 'operations', value: 0 }],
        },
      ]}
    />
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Concept" title="What is a stack?" />
      <p className="subtle-text mt-2 text-sm leading-7">
        A <strong className="text-white">stack</strong> is a linear data structure that follows the principle of LIFO (Last In, First Out).
        In everyday terms, think of a stack of plates: you add (push) a plate to the top of the stack, and you remove (pop) the plate from the top.
        The last element added is the first one to be removed.
      </p>
      {[
        { title: 'LIFO', body: 'Last In, First Out: the most recently added element is the first to be removed.' },
        { title: 'Real-world examples', body: 'Undo/redo buffers, function call stacks, browser back buttons, expression evaluation.' },
        { title: 'Stack vs Array', body: 'Arrays support random access by index; stacks only allow access via TOP.' },
        { title: 'Stack vs Linked List', body: 'Both are dynamic, but stacks restrict operations to TOP only.' },
      ].map((item) => (
        <div key={item.title} className="panel-muted rounded-2xl p-4">
          <p className="text-sm font-semibold text-slate-300">{item.title}</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
        </div>
      ))}
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'LIFO', value: 'Last In, First Out', tone: 'blue' },
            { label: 'TOP', value: 'entry/exit point', tone: 'green' },
            { label: 'Operations', value: 'Push/Pop/Peek', tone: 'orange' },
          ]}
        />
      </div>
    </section>
    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Node structure in three languages" />
      <CodeTabs
        snippets={{
          cpp: 'struct StackNode {\n  int data;\n  StackNode* next;\n  StackNode(int v) : data(v), next(nullptr) {}\n};',
          python: 'class StackNode:\n    def __init__(self, data):\n        self.data = data\n        self.next = None',
          java: 'class StackNode {\n    int data;\n    StackNode next;\n    StackNode(int data) { this.data = data; }\n}',
        }}
        title="Stack Node Structure"
        note="Each language represents a stack node with value and next pointer."
      />
    </div>
  </AutoSlideDeck>
);
