/** Österreichische Noten, nur ganze Noten. */
export type GradeValue = 1 | 2 | 3 | 4 | 5;

/** Bereich einer Note: Prüfung zu einem Themenpool oder Mitarbeit im Fach. */
export type GradeKind = 'exam' | 'participation';

export type Grade = {
  id: string;
  studentId: string;
  subjectId: string;
  /** Nur bei Prüfungsnoten gesetzt. */
  poolId: string | null;
  kind: GradeKind;
  value: GradeValue;
  comment: string | null;
  gradedBy: string;
  gradedAt: string;
  createdAt: string;
  updatedAt: string;
};

export type SubjectAverage = {
  exam: number | null;
  participation: number | null;
  total: number | null;
};

export const GRADE_LABELS: Record<GradeValue, string> = {
  1: 'Sehr gut',
  2: 'Gut',
  3: 'Befriedigend',
  4: 'Genügend',
  5: 'Nicht genügend',
};

/** Gewichtung pro Fach. Später pro Fach einstellbar. */
export const WEIGHTS: Record<GradeKind, number> = { exam: 0.7, participation: 0.3 };

function roundTwoDecimals(value: number): number {
  return Math.round(value * 100) / 100;
}

function exactAverage(values: number[]): number | null {
  if (values.length === 0) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function valuesOf(grades: Pick<Grade, 'kind' | 'value'>[], kind: GradeKind): number[] {
  return grades.filter((grade) => grade.kind === kind).map((grade) => grade.value);
}

/** Durchschnitt auf 2 Nachkommastellen, null ohne Werte. */
export function averageOf(values: number[]): number | null {
  const average = exactAverage(values);
  return average === null ? null : roundTwoDecimals(average);
}

/**
 * Schnitte eines Fachs. Der Gesamtschnitt gewichtet Prüfungen und Mitarbeit nach WEIGHTS,
 * fehlt ein Bereich, zählt nur der andere. Gerundet wird erst am Ende.
 */
export function subjectAverage(grades: Pick<Grade, 'kind' | 'value'>[]): SubjectAverage {
  const exam = exactAverage(valuesOf(grades, 'exam'));
  const participation = exactAverage(valuesOf(grades, 'participation'));
  return {
    exam: exam === null ? null : roundTwoDecimals(exam),
    participation: participation === null ? null : roundTwoDecimals(participation),
    total: weightedTotal(exam, participation),
  };
}

function weightedTotal(exam: number | null, participation: number | null): number | null {
  if (exam === null) return participation === null ? null : roundTwoDecimals(participation);
  if (participation === null) return roundTwoDecimals(exam);
  return roundTwoDecimals(exam * WEIGHTS.exam + participation * WEIGHTS.participation);
}

/** „2 (Gut)“ */
export function formatGrade(value: GradeValue): string {
  return `${value} (${GRADE_LABELS[value]})`;
}

/** „2,33“ mit Komma und immer 2 Nachkommastellen. */
export function formatAverage(value: number): string {
  return value.toFixed(2).replace('.', ',');
}
