import { describe, expect, it } from 'vitest';
import {
  averageOf,
  formatAverage,
  formatGrade,
  subjectAverage,
} from '../../../../shared/types/grades.js';

describe('averageOf', () => {
  it('rounds to two decimals', () => {
    expect(averageOf([1, 2, 2])).toBe(1.67);
    expect(averageOf([2, 2, 3])).toBe(2.33);
  });

  it('returns whole numbers unchanged', () => {
    expect(averageOf([1, 3])).toBe(2);
  });

  it('returns null without values', () => {
    expect(averageOf([])).toBeNull();
  });
});

describe('subjectAverage', () => {
  it('uses only exams when there is no participation grade', () => {
    const grades = [
      { kind: 'exam', value: 1 },
      { kind: 'exam', value: 2 },
    ] as const;

    expect(subjectAverage([...grades])).toEqual({ exam: 1.5, participation: null, total: 1.5 });
  });

  it('uses only participation when there are no exams', () => {
    expect(subjectAverage([{ kind: 'participation', value: 3 }])).toEqual({
      exam: null,
      participation: 3,
      total: 3,
    });
  });

  it('weights exams with 70 % and participation with 30 %', () => {
    const average = subjectAverage([
      { kind: 'exam', value: 1 },
      { kind: 'exam', value: 2 },
      { kind: 'participation', value: 3 },
    ]);

    expect(average).toEqual({ exam: 1.5, participation: 3, total: 1.95 });
  });

  it('rounds the total to two decimals', () => {
    const average = subjectAverage([
      { kind: 'exam', value: 1 },
      { kind: 'exam', value: 2 },
      { kind: 'exam', value: 2 },
      { kind: 'participation', value: 1 },
    ]);

    expect(average.exam).toBe(1.67);
    expect(average.total).toBe(1.47);
  });

  it('returns null everywhere without grades', () => {
    expect(subjectAverage([])).toEqual({ exam: null, participation: null, total: null });
  });
});

describe('formatGrade', () => {
  it('adds the word to the number', () => {
    expect(formatGrade(2)).toBe('2 (Gut)');
    expect(formatGrade(5)).toBe('5 (Nicht genügend)');
  });
});

describe('formatAverage', () => {
  it('uses a comma and two decimals', () => {
    expect(formatAverage(2.333)).toBe('2,33');
    expect(formatAverage(2)).toBe('2,00');
  });
});
