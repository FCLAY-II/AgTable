import type { ColDef, ColGroupDef, SortModelItem } from 'ag-grid-community';
import type { HTMLAttributes, ReactElement, ReactNode } from 'react';

import type { FilterDataUtilsTypes } from 'components/pagesComponents/AdminPages/components/AdminFilter/types';

export interface AgDataGridRowTypes {
  id?: string | number;
}

export interface RowDetailContentTypes<T> {
  row: T;
}

export type RowDetailMeta<T extends AgDataGridRowTypes> = T & {
  agIsDetailRow?: boolean;
  agDetailParent?: T;
};

export type ColumnWithMeta<T extends AgDataGridRowTypes> =
  | ColDef<RowDetailMeta<T>>
  | ColGroupDef<RowDetailMeta<T>>;

export interface AgDataGridProps<T extends AgDataGridRowTypes>
  extends HTMLAttributes<HTMLDivElement> {
  rows: T[];
  columns: (ColDef<T> | ColGroupDef<T>)[];
  isLoading: boolean;
  subTitle?: string;
  className?: string;
  height?: number;
  emptyTitle?: string;
  emptyMessage?: string;
  getRenderControlsHref?: (row: T) => string | null | undefined;
  total?: number;
  loadMore?: () => void;
  rowHeight?: number;
  onSortChange?: (sortModel: SortModelItem[]) => void;
  isServerSort?: boolean;
}

export interface AgDataGridRowExpandProps<T extends AgDataGridRowTypes>
  extends AgDataGridProps<T> {
  detailRowHeight?: number;
  rowDetailContent: (props: RowDetailContentTypes<T>) => ReactElement | null;
}

export interface UseAgGridServerSortReturnTypes {
  handleSortChange: (sortModel: SortModelItem[]) => void;
}

export interface UseAgGridServerSortParams {
  filterData: FilterDataUtilsTypes;
  serverSortThunk: () => void;
}

export interface CreateBodyScrollHandlerTypes {
  loadMore?: () => void;
  isLimit?: boolean;
  isLoading: boolean;
}

export interface AnimateDetailWrapperTypes {
  children: ReactNode;
}
