import type { Category, Score } from './grading';

/** 중학교 2학년 과학, 여러 담임반 학생이 섞인 분반을 가정한 가짜 데이터 */
export const categories: Category[] = [
  {
    id: 'lab',
    label: '실험보고서',
    weight: 40,
    aggregation: 'sum',
    assessments: [
      { id: 'lab1', label: '1. 밀도 측정', maxScore: 10 },
      { id: 'lab2', label: '2. 용해도', maxScore: 10 },
      { id: 'lab3', label: '3. 전기 회로', maxScore: 10 },
    ],
  },
  {
    id: 'pf',
    label: '포트폴리오',
    weight: 30,
    aggregation: 'average',
    assessments: [
      { id: 'pf1', label: '1학기', maxScore: 100 },
      { id: 'pf2', label: '탐구 일지', maxScore: 100 },
    ],
  },
  {
    id: 'talk',
    label: '발표',
    weight: 30,
    aggregation: 'sum',
    assessments: [{ id: 'talk1', label: '모둠 발표', maxScore: 20 }],
  },
];

export interface StudentRow {
  id: string;
  homeroom: string;
  number: number;
  name: string;
  memo: string;
  scores: Record<string, Score>;
}

const familyNames = ['김', '이', '박', '최', '정', '강', '조', '윤', '장', '임', '한', '오', '서', '신', '권'];
const givenNames = ['민준', '서연', '도윤', '하은', '시우', '지유', '예준', '수아', '주원', '하린', '지호', '서윤', '건우', '채원', '우진', '지아', '선우', '다은', '연우', '소율'];

/** 결정적 의사난수 (테스트 재현성) */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) % 2147483648;
    return s / 2147483648;
  };
}

export function makeStudents(count = 40): StudentRow[] {
  const rand = seeded(42);
  return Array.from({ length: count }, (_, i) => {
    const homeroom = i < count / 2 ? '2-3' : '2-4';
    const number = (i % (count / 2)) + 1;
    const scores: Record<string, Score> = {};
    for (const c of categories) {
      for (const a of c.assessments) {
        const r = rand();
        scores[a.id] = r < 0.07 ? null : r < 0.09 ? 'EX' : Math.round(a.maxScore * (0.5 + rand() * 0.5));
      }
    }
    return {
      id: `S${String(i + 1).padStart(3, '0')}`,
      homeroom,
      number,
      name: familyNames[i % familyNames.length] + givenNames[(i * 7) % givenNames.length],
      memo: '',
      scores,
    };
  });
}
