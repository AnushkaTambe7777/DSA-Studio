import type { ComponentType } from 'react';
import GraphLesson from './GraphLesson';
import { graphLessonData, type GraphLessonData, type GraphLessonLevel } from './lessonData';

export type GraphLessonMeta = GraphLessonData & { component: ComponentType };

export interface GraphCourseSection {
  id: string;
  title: string;
  subtitle: string;
  lessons: GraphLessonMeta[];
}

const createComponent = (data: GraphLessonData): ComponentType => {
  const Lesson: ComponentType = () => <GraphLesson data={data} />;
  Lesson.displayName = `GraphLesson_${data.id}`;
  return Lesson;
};

const withComponent = (data: GraphLessonData): GraphLessonMeta => ({
  ...data,
  component: createComponent(data),
});

const lessons = graphLessonData.map(withComponent);
const section = (
  id: string,
  title: string,
  subtitle: string,
  from: number,
  to: number,
): GraphCourseSection => ({
  id,
  title,
  subtitle,
  lessons: lessons.filter((lesson) => lesson.number >= from && lesson.number <= to),
});

export const graphCourse: GraphCourseSection[] = [
  section(
    'fundamentals',
    'Section A — Graph Fundamentals',
    'Vertices, edges, graph types, representations, and core properties.',
    1,
    5,
  ),
  section(
    'traversal',
    'Section B — Graph Traversal',
    'BFS, DFS, connected components, and undirected cycle detection.',
    6,
    10,
  ),
  section(
    'structures-algorithms',
    'Section C — Graph Structures and Algorithms',
    'Directed cycles, topological sorting, bipartite checks, and DSU.',
    11,
    15,
  ),
  section(
    'shortest-paths',
    'Section D — Shortest Paths',
    'Unweighted BFS paths, Dijkstra, Bellman-Ford, Floyd-Warshall, and DAG paths.',
    16,
    20,
  ),
  section(
    'advanced',
    'Section E — Advanced Graph Algorithms',
    'Minimum spanning trees, critical connectivity, and strongly connected components.',
    21,
    25,
  ),
];

export const graphLessons: GraphLessonMeta[] = graphCourse.flatMap((item) => item.lessons);
export const graphLessonById = new Map(graphLessons.map((lesson) => [lesson.id, lesson]));
export const findGraphLessonSection = (lessonId: string): GraphCourseSection | undefined =>
  graphCourse.find((item) => item.lessons.some((lesson) => lesson.id === lessonId));

export type { GraphLessonLevel };
