import * as React from 'react';
import { AppGrid, type GridColumn, type GridColumnGroup, type GridHandle, type GridPasteError, type GridRow } from './grid/AppGrid';
import { categories, makeStudents, type StudentRow } from './data';
import { categoryScore, formatScore, parseScoreText, totalScore, type MissingPolicy, type Score } from './grading';

type Row = StudentRow;

const params = new URLSearchParams(window.location.search);
const STUDENT_COUNT = Number(params.get('students') ?? 40);
/** ?extra=N : 성능 확인용으로 평가 열을 N개 더 붙인다 */
const EXTRA_COLUMNS = Number(params.get('extra') ?? 0);

const allCategories = EXTRA_COLUMNS
  ? [
      ...categories,
      {
        id: 'extra',
        label: '추가 평가',
        weight: 0,
        aggregation: 'sum' as const,
        assessments: Array.from({ length: EXTRA_COLUMNS }, (_, i) => ({ id: `x${i + 1}`, label: `추가 ${i + 1}`, maxScore: 10 })),
      },
    ]
  : categories;

export default function App() {
  const gridRef = React.useRef<GridHandle>(null);
  const [missing, setMissing] = React.useState<MissingPolicy>('zero');
  const [message, setMessage] = React.useState('');
  const [rows, setRows] = React.useState<GridRow<Row>[]>(() =>
    makeStudents(STUDENT_COUNT).map(s => {
      for (const c of allCategories) for (const a of c.assessments) if (!(a.id in s.scores)) s.scores[a.id] = 7;
      return { values: s };
    }),
  );

  const columns = React.useMemo<GridColumn<Row>[]>(() => {
    const fixed: GridColumn<Row>[] = [
      { id: 'homeroom', key: 'homeroom', label: '반', width: 56, align: 'center' },
      { id: 'number', key: 'number', label: '번호', width: 56, align: 'center' },
      { id: 'name', key: 'name', label: '이름', width: 80 },
    ];
    const scoreCols: GridColumn<Row>[] = allCategories.flatMap(c =>
      c.assessments.map<GridColumn<Row>>(a => ({
        id: a.id,
        key: ['scores', a.id],
        label: `${a.label} (${a.maxScore})`,
        width: 104,
        align: 'right',
        editable: true,
        editor: {
          type: 'text',
          startOnInput: true,
          formatValue: v => (v === null ? '' : v === 'EX' ? 'EX' : String(v)),
          parseValue: text => parseScoreText(text, a.maxScore),
          ariaLabel: ctx => `${(ctx.values as Row).name} ${a.label} 점수`,
          inputProps: { inputMode: 'decimal', autoComplete: 'off' },
        },
        parseClipboardText: text => parseScoreText(text, a.maxScore),
        getClipboardText: ({ value }) => formatScore(value as Score),
        getClassName: item => {
          const v = item.values.scores[a.id];
          return v === null ? 'cell-missing' : v === 'EX' ? 'cell-exempt' : '';
        },
        itemRender: ({ value }) => <>{formatScore(value as Score)}</>,
        getExportValue: ({ value }) => (typeof value === 'number' ? value : formatScore(value as Score)),
      })),
    );
    const derived: GridColumn<Row>[] = [
      ...allCategories
        .filter(c => c.weight > 0)
        .map<GridColumn<Row>>(c => ({
          id: `sum-${c.id}`,
          key: `sum-${c.id}`,
          label: `${c.label} 환산 (${c.weight}%)`,
          width: 120,
          align: 'right',
          className: 'cell-derived',
          itemRender: ({ values }) => <>{categoryScore(c, values.scores, missing)?.toFixed(2) ?? '-'}</>,
          getExportValue: ({ values }) => categoryScore(c, values.scores, missing),
        })),
      {
        id: 'total',
        key: 'total',
        label: '총점 (100)',
        width: 96,
        align: 'right',
        className: 'cell-total',
        itemRender: ({ values }) => <>{totalScore(allCategories, values.scores, missing).toFixed(2)}</>,
        getExportValue: ({ values }) => totalScore(allCategories, values.scores, missing),
      },
      {
        id: 'memo',
        key: 'memo',
        label: '관찰 메모 (한글 입력 확인용)',
        width: 260,
        editable: true,
        editor: { type: 'text', startOnInput: true, inputProps: { maxLength: 200, autoComplete: 'off' } },
      },
    ];
    return [...fixed, ...scoreCols, ...derived];
  }, [missing]);

  const columnGroups = React.useMemo<GridColumnGroup[]>(
    () => [
      ...allCategories.map(c => ({
        id: `g-${c.id}`,
        label: `${c.label} · ${c.weight}% · ${c.aggregation === 'sum' ? '합계' : '평균'}`,
        children: c.assessments.map(a => a.id),
      })),
      {
        id: 'g-result',
        label: '환산 결과',
        children: [...allCategories.filter(c => c.weight > 0).map(c => `sum-${c.id}`), 'total'],
      },
    ],
    [],
  );

  const onCellChange = React.useCallback((index: number, _values: Row, item: GridRow<Row>) => {
    setRows(cur => cur.map((r, i) => (i === index ? item : r)));
    setMessage('');
  }, []);

  const onPasteError = React.useCallback((e: GridPasteError) => {
    setMessage(`붙여넣기 거부: ${e.reason}${e.rowIndex !== undefined ? ` (행 ${e.rowIndex + 1}, 열 ${(e.columnIndex ?? 0) + 1})` : ''}`);
  }, []);

  const classAverage = (fn: (r: Row) => number | null) => {
    const nums = rows.map(r => fn(r.values)).filter((n): n is number => n !== null);
    return nums.length ? (nums.reduce((t, n) => t + n, 0) / nums.length).toFixed(2) : '-';
  };

  const summary = React.useMemo(() => {
    const firstDerived = columns.findIndex(c => c.id?.startsWith('sum-'));
    return {
      position: 'bottom' as const,
      columns: [
        { columnIndex: 0, colSpan: 3, itemRender: () => <strong>분반 평균</strong> },
        ...allCategories
          .filter(c => c.weight > 0)
          .map((c, i) => ({
            columnIndex: firstDerived + i,
            align: 'right' as const,
            itemRender: () => <strong>{classAverage(r => categoryScore(c, r.scores, missing))}</strong>,
          })),
        {
          columnIndex: firstDerived + allCategories.filter(c => c.weight > 0).length,
          align: 'right' as const,
          itemRender: () => <strong>{classAverage(r => totalScore(allCategories, r.scores, missing))}</strong>,
        },
      ],
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [columns, rows, missing]);

  return (
    <main className="page">
      <header className="page-head">
        <h1>과학 2학년 · 성적부 (BGrid 검증용)</h1>
        <p>
          점수 셀: 더블클릭·Enter·바로 입력으로 편집. 빈 값 = 미제출, <code>EX</code> = 면제. 엑셀에서 복사한 점수를 붙여넣을 수 있습니다.
        </p>
      </header>
      <div className="toolbar">
        <label>
          미제출 처리{' '}
          <select value={missing} onChange={e => setMissing(e.target.value as MissingPolicy)} aria-label="미제출 처리 방식">
            <option value="zero">0점으로 계산</option>
            <option value="exclude">계산에서 제외</option>
          </select>
        </label>
        <button type="button" onClick={() => gridRef.current?.exportExcel({ fileName: '성적부_과학2.xlsx', rows: 'source', columns: 'all' })}>
          엑셀(xlsx) 내보내기
        </button>
        <button type="button" onClick={() => gridRef.current?.exportCsv({ fileName: '성적부_과학2.csv', rows: 'source', columns: 'all', bom: true })}>
          CSV 내보내기
        </button>
        <output aria-live="polite" className="message" data-testid="message">
          {message}
        </output>
      </div>
      <AppGrid<Row>
        ref={gridRef}
        ariaLabel="성적부"
        rows={rows}
        columns={columns}
        columnGroups={columnGroups}
        rowKey="id"
        frozenColumns={3}
        height={Math.min(640, 64 + 34 * (rows.length + 2))}
        summary={summary}
        onCellChange={onCellChange}
        onPasteError={onPasteError}
      />
    </main>
  );
}
