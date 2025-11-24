import type {
  BodyScrollEvent,
  ICellRendererParams,
  IsFullWidthRowParams,
  RowHeightParams,
  SortChangedEvent,
  SortModelItem,
} from 'ag-grid-community';
import cn from 'classnames';
import type { ReactElement } from 'react';

import Icon from 'components/basic/Icon';
import { IconTypes } from 'components/basic/Icon/types';

import type {
  AgDataGridRowTypes,
  ColumnWithMeta,
  CreateBodyScrollHandlerTypes,
  RowDetailContentTypes,
  RowDetailMeta,
} from './types';

import s from './AgDataGrid.module.scss';

export const isDetailRow = <T extends AgDataGridRowTypes>(
  row: RowDetailMeta<T> | null | undefined,
): boolean => Boolean(row?.agIsDetailRow && row.agDetailParent);

/** строим внутренний массив строк с "детальными" строками под раскрытыми */
export const buildInternalRows = <T extends AgDataGridRowTypes>(params: {
  rows: T[];
  expandedRowIds: (string | number)[];
  rowDetailContent?: (props: RowDetailContentTypes<T>) => ReactElement | null;
}): RowDetailMeta<T>[] => {
  const { rows, expandedRowIds, rowDetailContent } = params;

  if (!rowDetailContent || expandedRowIds.length === 0) {
    return rows;
  }

  const expandedSet = new Set(expandedRowIds);
  const result: RowDetailMeta<T>[] = [];

  rows.forEach(row => {
    result.push(row);

    if (row.id !== undefined && expandedSet.has(row.id)) {
      const detailRow: RowDetailMeta<T> = {
        ...row,
        agIsDetailRow: true,
        agDetailParent: row,
      };

      result.push(detailRow);
    }
  });

  return result;
};

/** высота строки: для детальных — detailRowHeight, иначе rowHeight */
export const getRowHeightValue = <T extends AgDataGridRowTypes>(
  params: RowHeightParams<RowDetailMeta<T>>,
  detailRowHeight: number,
  rowHeight: number,
): number => {
  if (isDetailRow<T>(params.data)) {
    return detailRowHeight;
  }

  return rowHeight;
};

/** определяем, что строка должна быть full-width (детальная) */
export const isFullWidthDetailRow = <T extends AgDataGridRowTypes>(
  params: IsFullWidthRowParams<RowDetailMeta<T>>,
): boolean => isDetailRow<T>(params.rowNode.data);

//Обогащаем колонки: подменяем renderControl на стрелку/ссылку
export const buildColumnsWithMeta = <T extends AgDataGridRowTypes>(params: {
  columns: ColumnWithMeta<T>[];
  rowDetailContent?: (props: RowDetailContentTypes<T>) => ReactElement | null;
  expandedRowIds: (string | number)[];
}): ColumnWithMeta<T>[] => {
  const { columns, rowDetailContent, expandedRowIds } = params;

  return columns.map(column => {
    if ('colId' in column && column.colId === 'renderControl') {
      const enhancedCol: ColumnWithMeta<T> = {
        ...column,
        sortable: false,
        filter: false,
        cellRenderer: (
          cellParams: ICellRendererParams<RowDetailMeta<T>, unknown>,
        ) => {
          const row = cellParams.data;

          if (!row) {
            return null;
          }

          const targetRow = row.agDetailParent ?? row;

          if (rowDetailContent) {
            const rowId = targetRow.id;
            const isExpanded =
              rowId !== null &&
              rowId !== undefined &&
              expandedRowIds.includes(rowId);

            return (
              <Icon
                icon={IconTypes.arrowDownOutline}
                className={cn(s.collapseIcon, {
                  [s.collapseIconOpen]: isExpanded,
                })}
              />
            );
          }
        },
      };

      return enhancedCol;
    }

    return column;
  });
};

export const createBodyScrollHandler = <T extends AgDataGridRowTypes>({
  loadMore,
  isLoading,
  isLimit,
}: CreateBodyScrollHandlerTypes): ((event: BodyScrollEvent<T>) => void) => {
  return (event: BodyScrollEvent<T>): void => {
    if (event.direction === 'horizontal') return;
    if (!loadMore || isLoading || isLimit) return;

    const api = event.api;
    const lastDisplayedIndex = api.getLastDisplayedRowIndex();
    const displayedCount = api.getDisplayedRowCount();

    if (displayedCount === 0 || lastDisplayedIndex < 0) return;
    if (lastDisplayedIndex >= displayedCount - 1) {
      loadMore();
    }
  };
};

export const createSortChangedHandler = <T extends AgDataGridRowTypes>(
  onSortChange?: (sortModel: SortModelItem[]) => void,
): ((event: SortChangedEvent<T>) => void) => {
  if (!onSortChange) {
    return (): void => {};
  }

  return (event: SortChangedEvent<T>): void => {
    const [primaryColumn] = event.columns ?? [];

    if (!primaryColumn) {
      onSortChange([]);

      return;
    }

    const sort = primaryColumn.getSort();
    const colId = primaryColumn.getColId();

    let sortModel: SortModelItem[] = [];

    if (sort === 'asc' || sort === 'desc') {
      sortModel = [
        {
          colId,
          sort,
        },
      ];
    }

    onSortChange(sortModel);
  };
};
