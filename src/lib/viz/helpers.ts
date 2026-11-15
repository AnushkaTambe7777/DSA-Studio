import type { CellState } from './types';

export const filledStates = (length: number, state: CellState = 'default'): CellState[] =>
  Array.from({ length }, () => state);

export const parseArrayInput = (text: string, fallback: number[]): number[] => {
  const values = text
    .split(/[\s,;]+/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => Number(part))
    .filter((value) => Number.isFinite(value));

  if (values.length < 2) return fallback;
  return values.slice(0, 16).map((value) => Math.trunc(value));
};

export const formatArrayInput = (values: number[]): string => values.join(', ');

export const randomArray = (length = 8, min = 8, max = 99): number[] =>
  Array.from({ length }, () => Math.floor(Math.random() * (max - min + 1)) + min);

export const randomSortedArray = (length = 10, min = 5, max = 99): number[] =>
  randomArray(length, min, max).sort((left, right) => left - right);

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);
