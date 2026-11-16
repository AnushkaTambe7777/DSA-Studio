import React from 'react';
import AutoSlideDeck from '../../components/lesson/slides/AutoSlideDeck';
import TreeVizPlayer from '../../components/viz/trees/TreeVizPlayer';
import CodeTabs from '../../components/CodeTabs';
import {
  Callout,
  CommonMistakes,
  KeyTakeaways,
  Objectives,
  Pseudocode,
  SectionHeading,
  StepList,
} from '../../components/lesson/LessonUI';
import type { TreeLessonData } from './lessonData';

const TreeLesson: React.FC<{ data: TreeLessonData }> = ({ data }) => (
  <AutoSlideDeck labels={['Visualize', 'Concept', 'Dry Run Guide', 'Code']}>
    <TreeVizPlayer
      algorithmId={data.algorithmId}
      title={data.title}
      description={data.description}
      note={data.note}
      accent={data.level === 'Advanced' ? 'orange' : data.level === 'Intermediate' ? 'green' : 'blue'}
      initialInput={data.initialInput}
      initialTarget={data.initialTarget}
      initialSource={data.initialSource}
      initialDestination={data.initialDestination}
    />

    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker={`Lesson ${data.number} - ${data.level}`} title={data.title}>
        {data.description}
      </SectionHeading>
      <div className="mt-4">
        <Objectives items={data.objectives} />
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {data.ideas.map((idea) => (
          <div key={idea.title} className="panel-muted rounded-2xl p-4">
            <p className="text-sm font-semibold text-slate-200">{idea.title}</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">{idea.body}</p>
          </div>
        ))}
        <div className="panel-muted rounded-2xl p-4">
          <p className="text-sm font-semibold text-slate-200">Complexity</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <span className="rounded-full border border-neon-blue/30 bg-neon-blue/10 px-2.5 py-1 font-mono text-[11px] text-neon-blue">Time {data.complexity.time}</span>
            <span className="rounded-full border border-neon-green/30 bg-neon-green/10 px-2.5 py-1 font-mono text-[11px] text-neon-green">Space {data.complexity.space}</span>
          </div>
          <p className="mt-2 text-xs leading-5 text-slate-400">{data.complexity.why}</p>
        </div>
      </div>
      <div className="mt-4">
        <Callout tone="blue" title="Key idea">{data.note}</Callout>
      </div>
    </section>

    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Detailed dry run" title="What to watch in the execution" />
      <div className="mt-4">
        <StepList steps={data.steps} />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <CommonMistakes items={data.mistakes} />
        <KeyTakeaways items={data.takeaways} />
      </div>
      <div className="mt-4">
        <Pseudocode
          code={`Procedure ${data.title}\n  Read the tree using level order or hierarchy syntax\n  Validate the input shape and required parameters\n  Initialize the algorithm's working structures\n  Repeat until the tree is fully processed\n    Inspect the current node, child links, or metadata\n    Update states, links, labels, and derived values\n    Record one immutable tree snapshot\n  Report the final result and complexity`}
          caption="Every tree lesson uses the same trace contract: initialize, inspect, update, snapshot, report."
        />
      </div>
    </section>

    <div className="space-y-3">
      <SectionHeading kicker="Code" title={`${data.title} in three languages`} />
      <CodeTabs snippets={data.code} title={data.title} note={data.codeNote} />
    </div>
  </AutoSlideDeck>
);

export default TreeLesson;
