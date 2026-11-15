import React, { type ReactNode } from 'react';
import CodeTabs from '../../components/CodeTabs';
import {
  PropertyChips,
  Pseudocode,
  SectionHeading,
  StepList,
  type ComplexityRow,
} from '../../components/lesson/LessonUI';
import SlideDeck, { type LessonSlide } from '../../components/lesson/slides/SlideDeck';
import type { SnippetSet } from './code/types';

export interface AlgorithmLessonData {
  objectives: string[];
  concept: ReactNode;
  intuition: ReactNode;
  steps: { title: string; detail: string }[];
  visual: ReactNode;
  pseudocode: string;
  code: SnippetSet;
  codeNote?: string;
  complexity: ComplexityRow[];
  properties: { label: string; value: string; tone?: 'blue' | 'green' | 'orange' | 'slate' }[];
  advantages?: string[];
  limitations?: string[];
  mistakes: string[];
  takeaways: string[];
  extra?: ReactNode;
}

export const AlgorithmLesson: React.FC<{ data: AlgorithmLessonData }> = ({ data }) => {
  const slides: LessonSlide[] = [
    {
      id: 'visualize',
      kicker: 'Run it',
      label: 'Watch the algorithm work',
      content: data.visual,
    },
    {
      id: 'execution',
      kicker: 'Mechanics',
      label: 'How it moves',
      content: (
        <div className="space-y-3">
          <section className="panel rounded-2xl p-4">
            <StepList steps={data.steps} />
          </section>
          <section className="panel-muted rounded-2xl p-4">
            <SectionHeading kicker="Pseudocode" title="The exact loop" />
            <div className="mt-3">
              <Pseudocode code={data.pseudocode} />
            </div>
          </section>
        </div>
      ),
    },
    {
      id: 'complexity',
      kicker: 'Cost',
      label: 'Time and space',
      content: <PropertyChips items={data.properties} />,
    },
    {
      id: 'code',
      kicker: 'Code',
      label: 'C++, Python and Java',
      content: <CodeTabs snippets={data.code} title="Algorithm Implementation" note={data.codeNote} />,
    },
  ];

  return <SlideDeck slides={slides} ariaLabel="Algorithm lesson" />;
};
