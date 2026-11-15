import React from 'react';
import CodeTabs from '../../../components/CodeTabs';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import MatrixTraversalLab from '../../../components/viz/MatrixTraversalLab';
import { Formula, PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';
import { matrixCode } from '../code';

export const MatrixLesson: React.FC = () => (
  <AutoSlideDeck labels={['Matrix lab', 'Row-major memory', 'Code']}>
    <MatrixTraversalLab />

    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Memory" title="A grid becomes one flat row" />
      <div className="mt-4">
        <Formula caption="R and C are the row and column counts; size is bytes per element.">
          Address(M[row][col]) = Base + (row × C + col) × Size
        </Formula>
      </div>

      <div className="mt-5 flex flex-wrap gap-1">
        {Array.from({ length: 12 }).map((_, index) => {
          const row = Math.floor(index / 4);
          const tone =
            row === 0
              ? 'border-neon-blue/30 bg-neon-blue/15 text-neon-blue'
              : row === 1
                ? 'border-neon-green/30 bg-neon-green/15 text-neon-green'
                : 'border-neon-orange/30 bg-neon-orange/15 text-neon-orange';
          const active = index === 6;

          return (
            <span
              key={index}
              className={`flex h-9 w-9 items-center justify-center rounded-lg border font-mono text-[10px] ${tone} ${
                active ? 'ring-2 ring-white/70' : ''
              }`}
            >
              {index}
            </span>
          );
        })}
      </div>

      <p className="subtle-text mt-3 text-xs leading-5">
        M[1][2] → flat 6 → byte 4120 with base 4096 and 4-byte ints.
      </p>

      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Access', value: 'O(1)', tone: 'green' },
            { label: 'Traversal', value: 'O(R × C)', tone: 'blue' },
            { label: 'Storage', value: 'row-major', tone: 'orange' },
          ]}
        />
      </div>
    </section>

    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Matrix traversal in three languages" />
      <CodeTabs
        snippets={matrixCode}
        note="C++ vector<vector<int>> and Java int[][] are arrays of row arrays; each row can live in a separate block."
      />
    </div>
  </AutoSlideDeck>
);
