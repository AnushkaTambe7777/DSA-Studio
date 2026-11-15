import React, { createContext, useContext } from 'react';

export interface LessonNavTarget {
  label: string;
  onClick: () => void;
}

export interface LessonNavValue {
  previousLesson?: LessonNavTarget;
  nextLesson?: LessonNavTarget;
}

const LessonNavContext = createContext<LessonNavValue>({});

export const LessonNavProvider: React.FC<{ value: LessonNavValue; children: React.ReactNode }> = ({
  value,
  children,
}) => <LessonNavContext.Provider value={value}>{children}</LessonNavContext.Provider>;

export const useLessonNav = (): LessonNavValue => useContext(LessonNavContext);
