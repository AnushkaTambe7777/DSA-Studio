import React from 'react';
import SlideDeck, { type LessonSlide } from './SlideDeck';

interface AutoSlideDeckProps {
  labels: string[];
  children: React.ReactNode;
  previousLesson?: { label: string; onClick: () => void };
  nextLesson?: { label: string; onClick: () => void };
}

const AutoSlideDeck: React.FC<AutoSlideDeckProps> = ({ labels, children, previousLesson, nextLesson }) => {
  const slides: LessonSlide[] = React.Children.toArray(children).map((child, index) => ({
    id: `slide-${index}`,
    label: labels[index] ?? `Part ${index + 1}`,
    content: child,
  }));

  return <SlideDeck slides={slides} previousLesson={previousLesson} nextLesson={nextLesson} />;
};

export default AutoSlideDeck;
