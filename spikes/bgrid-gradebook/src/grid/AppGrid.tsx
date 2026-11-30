/**
 * 그리드 어댑터.
 * 앱 코드는 beautiful-grid를 직접 import하지 않고 이 파일만 쓴다.
 * 라이브러리를 교체해야 하면 이 폴더만 다시 구현한다.
 */
import * as React from 'react';
import {
  BGrid,
  type BGridCellSelectionPasteError,
  type BGridColumn,
  type BGridColumnGroupNode,
  type BGridDataItem,
  type BGridProps,
  type BGridRef,
} from 'beautiful-grid';

export type { BGridColumn as GridColumn, BGridColumnGroupNode as GridColumnGroup, BGridDataItem as GridRow };
export type GridHandle = BGridRef;
export type GridPasteError = BGridCellSelectionPasteError;

function useElementSize(ref: React.RefObject<HTMLDivElement | null>) {
  const [size, setSize] = React.useState({ width: 0, height: 0 });
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setSize({ width: el.clientWidth, height: el.clientHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return size;
}

export interface AppGridProps<T> {
  rows: BGridDataItem<T>[];
  columns: BGridColumn<T>[];
  columnGroups?: BGridColumnGroupNode[];
  rowKey: string;
  frozenColumns?: number;
  height: number;
  ariaLabel: string;
  summary?: BGridProps<T>['summary'];
  onCellChange: (rowIndex: number, values: T, item: BGridDataItem<T>) => void;
  onPasteError?: (error: BGridCellSelectionPasteError) => void;
}

function AppGridInner<T>(props: AppGridProps<T>, ref: React.ForwardedRef<GridHandle>) {
  const boxRef = React.useRef<HTMLDivElement>(null);
  const { width } = useElementSize(boxRef);
  return (
    <div ref={boxRef} className="app-grid" style={{ height: props.height }} aria-label={props.ariaLabel}>
      {width > 0 && (
        <BGrid<T>
          ref={ref}
          width={width}
          height={props.height}
          data={props.rows}
          columns={props.columns}
          columnGroups={props.columnGroups}
          headerHeight={props.columnGroups ? 64 : undefined}
          rowKey={props.rowKey}
          frozenColumnIndex={props.frozenColumns}
          summary={props.summary}
          editable
          editTrigger="dblclick"
          variant="vertical-bordered"
          cellSelectionOptions={{ enabled: true, onPasteError: props.onPasteError }}
          cellNavigationOptions={{ enabled: true, editOnEnter: true }}
          onChangeData={(index, _col, values, _column, meta) => {
            if (meta) props.onCellChange(index, values, meta.dataItem);
          }}
        />
      )}
    </div>
  );
}

export const AppGrid = React.forwardRef(AppGridInner) as <T>(
  props: AppGridProps<T> & { ref?: React.Ref<GridHandle> },
) => React.ReactElement;
