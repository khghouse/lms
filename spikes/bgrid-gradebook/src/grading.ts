/**
 * 성적 계산 규칙 (기획서 GBK-02, GBK-04).
 * 그리드 라이브러리와 무관한 순수 함수로 둔다. 라이브러리를 바꿔도 이 파일은 그대로 남는다.
 */

/** 점수 셀 값: 숫자 = 점수, null = 미제출, 'EX' = 면제 */
export type Score = number | null | 'EX';

export type Aggregation = 'sum' | 'average';

export interface Assessment {
  id: string;
  label: string;
  maxScore: number;
}

export interface Category {
  id: string;
  label: string;
  /** 반영 비율(%) */
  weight: number;
  aggregation: Aggregation;
  assessments: Assessment[];
}

export type MissingPolicy = 'zero' | 'exclude';

/** 반올림: 소수 digits 자리 (half-up). 부동소수 오차를 줄이려고 지수 표기로 계산한다. */
export function roundHalfUp(value: number, digits: number): number {
  const shifted = Number(`${Math.abs(value)}e${digits}`);
  const rounded = Math.round(shifted);
  return Math.sign(value) * Number(`${rounded}e-${digits}`);
}

/**
 * 카테고리 환산 점수 = (카테고리 득점률) × 반영 비율.
 * - sum: Σ점수 / Σ만점
 * - average: 평가별 득점률의 평균
 * 면제(EX)는 분자, 분모 모두에서 뺀다. 미제출(null)은 정책에 따라 0점 또는 제외.
 * 계산 가능한 평가가 하나도 없으면 null.
 */
export function categoryScore(
  category: Category,
  scores: Record<string, Score>,
  missing: MissingPolicy,
  digits = 2,
): number | null {
  const counted = category.assessments
    .map(a => ({ a, s: scores[a.id] }))
    .filter(({ s }) => s !== 'EX' && !(s === null && missing === 'exclude'))
    .map(({ a, s }) => ({ max: a.maxScore, got: typeof s === 'number' ? s : 0 }));

  if (counted.length === 0) return null;

  const ratio =
    category.aggregation === 'sum'
      ? counted.reduce((t, c) => t + c.got, 0) / counted.reduce((t, c) => t + c.max, 0)
      : counted.reduce((t, c) => t + c.got / c.max, 0) / counted.length;

  return roundHalfUp(ratio * category.weight, digits);
}

/** 총점 = 카테고리 환산 점수 합. 계산 불가 카테고리는 0으로 본다. */
export function totalScore(
  categories: Category[],
  scores: Record<string, Score>,
  missing: MissingPolicy,
  digits = 2,
): number {
  const sum = categories.reduce((t, c) => t + (categoryScore(c, scores, missing, 12) ?? 0), 0);
  return roundHalfUp(sum, digits);
}

/** 붙여넣기, 입력 텍스트를 점수로 해석한다. 잘못된 값은 예외를 던진다. */
export function parseScoreText(text: string, maxScore: number): Score {
  const t = text.trim();
  if (t === '' || t === '미제출' || t === '-') return null;
  if (t.toUpperCase() === 'EX' || t === '면제') return 'EX';
  const n = Number(t.replace(/,/g, ''));
  if (!Number.isFinite(n)) throw new Error(`숫자가 아닙니다: "${text}"`);
  if (n < 0 || n > maxScore) throw new Error(`0~${maxScore} 범위를 벗어났습니다: ${n}`);
  return n;
}

export function formatScore(s: Score): string {
  if (s === null) return '미제출';
  if (s === 'EX') return '면제';
  return String(s);
}
