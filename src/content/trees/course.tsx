import type { ComponentType } from 'react';
import TreeLesson from './TreeLesson';
import { treeLessonData, type TreeLessonData, type TreeLessonLevel } from './lessonData';

export type TreeLessonMeta = TreeLessonData & { component: ComponentType };

export interface TreeCourseSection {
  id: string;
  title: string;
  subtitle: string;
  lessons: TreeLessonMeta[];
}

const createComponent = (data: TreeLessonData): ComponentType => {
  const Lesson: ComponentType = () => <TreeLesson data={data} />;
  Lesson.displayName = `TreeLesson_${data.id}`;
  return Lesson;
};

const withComponent = (data: TreeLessonData): TreeLessonMeta => ({
  ...data,
  component: createComponent(data),
});

const lessons = treeLessonData.map(withComponent);
const section = (
  id: string,
  title: string,
  subtitle: string,
  from: number,
  to: number,
): TreeCourseSection => ({
  id,
  title,
  subtitle,
  lessons: lessons.filter((lesson) => lesson.number >= from && lesson.number <= to),
});

export const treeCourse: TreeCourseSection[] = [
  section(
    'fundamentals',
    'Section A - Tree Fundamentals',
    'Roots, terminology, tree families, binary properties, and memory representation.',
    1,
    5,
  ),
  section(
    'binary-trees',
    'Section B - Binary Trees',
    'Implementation, inorder, preorder, postorder, level order, and tree statistics.',
    6,
    10,
  ),
  section(
    'bst',
    'Section C - Binary Search Trees',
    'Ordering invariants, search, insertion, deletion, extremes, validation, and construction.',
    11,
    15,
  ),
  section(
    'balanced-heaps',
    'Section D - AVL Trees and Heaps',
    'Balance factors, rotations, AVL updates, heap structure, heap operations, and heap sort.',
    16,
    20,
  ),
  section(
    'advanced',
    'Section E - Advanced Tree Structures',
    'Tries, lowest common ancestor, diameter, segment trees, and Fenwick trees.',
    21,
    25,
  ),
];

export const treeLessons: TreeLessonMeta[] = treeCourse.flatMap((item) => item.lessons);
export const treeLessonById = new Map(treeLessons.map((lesson) => [lesson.id, lesson]));
export const findTreeLessonSection = (lessonId: string): TreeCourseSection | undefined =>
  treeCourse.find((item) => item.lessons.some((lesson) => lesson.id === lessonId));

export type { TreeLessonLevel };
